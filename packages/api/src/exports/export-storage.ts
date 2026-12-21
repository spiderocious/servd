import type { ExportJob } from './export-types'
import { isTerminal } from './export-types'

const PREFIX = 'servd:exports:v1:'
const MAX_JOBS = 15
const MAX_AGE_MS = 24 * 60 * 60 * 1000
/** A job still queued/processing after this long is considered lost (the worker would have finished). */
const STALE_ACTIVE_MS = 60 * 60 * 1000

function isJob(v: unknown): v is ExportJob {
  if (typeof v !== 'object' || v === null) return false
  const j = v as Record<string, unknown>
  return typeof j.id === 'string' && typeof j.status === 'string' && typeof j.title === 'string' && typeof j.progress === 'number'
    && typeof j.requestedAt === 'string' && (j.source === 'audit' || j.source === 'reports')
}

/** Read persisted jobs, dropping malformed, expired, or long-stale-active entries. */
export function loadJobs(userKey: string): ExportJob[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(PREFIX + userKey)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    const now = Date.now()
    return parsed.filter(isJob).filter((j) => {
      const age = now - new Date(j.requestedAt).getTime()
      return age < MAX_AGE_MS && (isTerminal(j.status) || age < STALE_ACTIVE_MS)
    })
  } catch {
    // Corrupt JSON or storage blocked — start clean rather than break the app.
    return []
  }
}

export function saveJobs(userKey: string, jobs: ExportJob[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PREFIX + userKey, JSON.stringify(jobs.slice(0, MAX_JOBS)))
  } catch {
    // Quota/private mode: persistence is best-effort; in-memory state still works.
  }
}
