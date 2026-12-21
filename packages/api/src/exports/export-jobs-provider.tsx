import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useMutation, useQueries } from '@tanstack/react-query'
import { apiClient } from '../services/api-client'
import { EP } from '../constants/endpoints'
import { useAuth } from '../context/auth-context'
import { loadJobs, saveJobs } from './export-storage'
import { isTerminal } from './export-types'
import type { ExportEvent, ExportJob, ExportSource, RawExportJob, StartExportInput } from './export-types'

const POLL_MS = 2000
const MAX_JOBS = 15

export interface ExportJobsValue {
  /** Newest first. */
  jobs: ExportJob[]
  /** Enqueue an export; it is tracked + persisted + polled from here on. */
  start: (input: StartExportInput) => void
  /** True while an export with this dedupe key is queued/processing (or its request is in flight). */
  isRunning: (dedupeKey: string) => boolean
  /** Open a ready job's download. */
  download: (job: ExportJob) => void
  /** Cancel an unfinished export: removes it now, stops polling, and tells the server to abort it. */
  cancel: (id: string) => void
  /** Remove one job from the tray. */
  dismiss: (id: string) => void
  /** Remove every finished (ready/failed) job. */
  clearFinished: () => void
}

const ExportJobsContext = createContext<ExportJobsValue | null>(null)

function pollPath(source: ExportSource, id: string): string {
  return source === 'audit' ? EP.OWNER_AUDIT_EXPORT_JOB(id) : EP.OWNER_REPORTS_EXPORT(id)
}

function cancelPath(source: ExportSource, id: string): string {
  return source === 'audit' ? EP.OWNER_AUDIT_EXPORT_CANCEL(id) : EP.OWNER_REPORTS_EXPORT_CANCEL(id)
}

function normalizeJob(
  raw: RawExportJob,
  input: Pick<StartExportInput, 'source' | 'dedupeKey' | 'title'>,
): ExportJob {
  return {
    id: raw.id,
    source: input.source,
    dedupeKey: input.dedupeKey,
    title: raw.title ?? raw.reportTitle ?? input.title,
    status: raw.status,
    stage: raw.stage ?? (raw.status === 'ready' ? 'ready' : 'queued'),
    progress: raw.progress ?? (raw.status === 'ready' ? 100 : 0),
    downloadUrl: raw.downloadUrl,
    errorCode: raw.errorCode,
    requestedAt: raw.requestedAt,
    completedAt: raw.completedAt,
  }
}

export interface ExportJobsProviderProps {
  children: ReactNode
  /** Called once per job when it turns ready/failed, or when the enqueue request itself fails. */
  onEvent?: (event: ExportEvent) => void
}

/**
 * Export jobs: tracks every PDF export the user starts, polls the unfinished ones, and persists the
 * list in localStorage (per user) so progress and finished downloads survive navigation, refresh and
 * hard refresh. Feature state is Context + useState; the polling itself is TanStack Query.
 * Keyed by user so a different login never sees someone else's exports.
 */
export function ExportJobsProvider({ children, onEvent }: Readonly<ExportJobsProviderProps>) {
  const { user } = useAuth()
  // NEVER `key` this on the user: it wraps the whole app (router included), so a key flip on login
  // would remount every screen — e.g. re-run /auth/callback and spend its one-time code twice.
  // ExportJobsInner reloads the per-user storage in place instead.
  return (
    <ExportJobsInner userKey={user?.id ?? 'anon'} onEvent={onEvent}>
      {children}
    </ExportJobsInner>
  )
}

function ExportJobsInner({
  children,
  userKey,
  onEvent,
}: Readonly<ExportJobsProviderProps & { userKey: string }>) {
  const [jobs, setJobs] = useState<ExportJob[]>(() => loadJobs(userKey))
  const [pendingKeys, setPendingKeys] = useState<string[]>([])
  // The user changed (login/logout): swap in THAT user's stored exports without remounting children.
  // Adjusting state during render re-renders before commit, so the save effect never writes the old
  // user's jobs under the new key.
  const [loadedFor, setLoadedFor] = useState(userKey)
  if (loadedFor !== userKey) {
    setLoadedFor(userKey)
    setJobs(loadJobs(userKey))
    setPendingKeys([])
  }
  // Jobs started in THIS page session auto-open their download when ready; restored ones don't.
  const startedHere = useRef(new Set<string>())
  const onEventRef = useRef(onEvent)
  useEffect(() => {
    onEventRef.current = onEvent
  }, [onEvent])

  useEffect(() => {
    saveJobs(userKey, jobs)
  }, [userKey, jobs])

  const request = useMutation({
    mutationFn: (input: StartExportInput) => apiClient.post<RawExportJob>(input.path, {}),
  })

  const start = useCallback(
    (input: StartExportInput) => {
      setPendingKeys((k) => [...k, input.dedupeKey])
      request.mutate(input, {
        onSuccess: (raw) => {
          startedHere.current.add(raw.id)
          setJobs((prev) => [normalizeJob(raw, input), ...prev.filter((j) => j.id !== raw.id)].slice(0, MAX_JOBS))
        },
        onError: () => onEventRef.current?.({ type: 'request-failed', title: input.title }),
        onSettled: () =>
          setPendingKeys((k) => {
            const at = k.indexOf(input.dedupeKey)
            return at < 0 ? k : [...k.slice(0, at), ...k.slice(at + 1)]
          }),
      })
    },
    [request],
  )

  // One query per tracked job: unfinished jobs poll every 2s; finished ones fetch once on mount to
  // refresh a (possibly expired) presigned download URL after a reload.
  const results = useQueries({
    queries: jobs.map((j) => ({
      queryKey: ['exports', j.source, j.id] as const,
      queryFn: () => apiClient.get<RawExportJob>(pollPath(j.source, j.id)),
      refetchInterval: isTerminal(j.status) ? (false as const) : POLL_MS,
      staleTime: isTerminal(j.status) ? Infinity : 0,
      retry: isTerminal(j.status) ? 0 : 2,
    })),
  })

  // Merge server state into the tracked list; fire events on active → terminal transitions only.
  const merged = results
    .map((r) => `${r.data?.status}|${r.data?.stage}|${r.data?.progress}|${r.data?.downloadUrl ?? ''}|${r.isError}`)
    .join(',')
  useEffect(() => {
    const events: ExportEvent[] = []
    const next = jobs.map((job, i) => {
      const r = results[i]
      if (!r) return job
      let updated = job
      if (r.data) {
        updated = normalizeJob(r.data, { source: job.source, dedupeKey: job.dedupeKey, title: job.title })
      } else if (r.isError && !isTerminal(job.status)) {
        updated = { ...job, status: 'failed', errorCode: job.errorCode ?? 'SV-EXPORT-LOST' }
      }
      if (!isTerminal(job.status) && isTerminal(updated.status)) {
        events.push({ type: updated.status === 'ready' ? 'ready' : 'failed', job: updated })
      }
      return updated
    })
    // A job cancelled elsewhere (another tab/device) just disappears from the tray.
    const live = next.filter((j) => j.status !== 'cancelled')
    const changed = live.length !== next.length || next.some((j, i) => j !== jobs[i] && JSON.stringify(j) !== JSON.stringify(jobs[i]))
    if (!changed) return
    setJobs(live)
    for (const e of events) {
      onEventRef.current?.(e)
      if (e.type === 'ready' && e.job.downloadUrl && startedHere.current.delete(e.job.id)) {
        window.open(e.job.downloadUrl, '_blank', 'noopener,noreferrer')
      }
    }
    // `merged` is the change signature for `results`; jobs is read fresh inside.
  }, [merged])

  const isRunning = useCallback(
    (key: string) => pendingKeys.includes(key) || jobs.some((j) => j.dedupeKey === key && !isTerminal(j.status)),
    [jobs, pendingKeys],
  )
  const download = useCallback((job: ExportJob) => {
    if (job.downloadUrl) window.open(job.downloadUrl, '_blank', 'noopener,noreferrer')
  }, [])
  const cancel = useCallback(
    (id: string) => {
      const job = jobs.find((j) => j.id === id)
      if (!job || isTerminal(job.status)) return
      // Optimistic: drop it now → its poll query unmounts (polling stops) and the tray updates at once.
      setJobs((p) => p.filter((j) => j.id !== id))
      startedHere.current.delete(id)
      apiClient.post(cancelPath(job.source, id), {}).catch(() => {
        onEventRef.current?.({ type: 'cancel-failed', title: job.title })
      })
    },
    [jobs],
  )
  const dismiss = useCallback((id: string) => setJobs((p) => p.filter((j) => j.id !== id)), [])
  const clearFinished = useCallback(() => setJobs((p) => p.filter((j) => !isTerminal(j.status))), [])

  const value = useMemo<ExportJobsValue>(
    () => ({ jobs, start, isRunning, download, cancel, dismiss, clearFinished }),
    [jobs, start, isRunning, download, cancel, dismiss, clearFinished],
  )
  return <ExportJobsContext.Provider value={value}>{children}</ExportJobsContext.Provider>
}

export function useExportJobs(): ExportJobsValue {
  const ctx = useContext(ExportJobsContext)
  if (!ctx) throw new Error('useExportJobs must be used inside <ExportJobsProvider>')
  return ctx
}
