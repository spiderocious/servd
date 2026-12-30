import { useCallback, useEffect, useRef, useState } from 'react'
import { ApiError } from '@servd/core'
import { presignAndUpload } from '@servd/api'
import { isPdf } from '../helpers/validate-source-files'
import { isBlurry } from '../helpers/blur-check'
import { addDraftPage, createDraft, removeDraftPage, reorderDraftPages, submitDraft, fetchAiSnapJob } from './use-aisnap'
import type { AiSnapJobView } from '../types/aisnap'

/** One page of the session, on screen. `remoteUrl` is set once it is saved to the draft. */
export interface DraftPhoto {
  id: string
  file: File | null
  previewUrl: string | null
  remoteUrl?: string
  /** checking = saved, sharpness not judged yet; good/blurry = the advisory verdict; uploading/error = transfer state. */
  state: 'checking' | 'good' | 'blurry' | 'uploading' | 'error'
  /** 0–1 while uploading. */
  progress: number
}

const isPdfRef = (ref: string) => /\.pdf(\?|$)/i.test(ref)

function fromPage(ref: string): DraftPhoto {
  return { id: ref, file: null, previewUrl: isPdfRef(ref) ? null : ref, remoteUrl: ref, state: 'good', progress: 1 }
}

export interface DraftSessionOptions {
  /** A draft to resume (from the URL or the Menus list). */
  initialDraftId?: string | null
  menuName?: string
  menuGroupId?: string
  /** Called once when a new draft is created, so the screen can put its id in the URL. */
  onDraftCreated?: (id: string) => void
}

/**
 * The AI-Snap photo session (C-05), shared by the desktop photos screen and the phone flow. The first photo creates a
 * **draft job** on the server; every photo then uploads AS IT IS ADDED (with a per-file progress fraction) and is
 * registered on the draft, so nothing is lost to a refresh, a crash or a flaky connection. Uploads run one after
 * another, so the on-screen order is always the order the server stores (and the order the reader will see).
 * Reordering and removing are mirrored to the draft; "Read" submits it.
 */
export function useDraftSession({ initialDraftId = null, menuName, menuGroupId, onDraftCreated }: DraftSessionOptions = {}) {
  const [draftId, setDraftId] = useState<string | null>(initialDraftId)
  const [photos, setPhotos] = useState<DraftPhoto[]>([])
  const [loading, setLoading] = useState(Boolean(initialDraftId))
  const [gone, setGone] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const draftRef = useRef<string | null>(initialDraftId)
  const queue = useRef<Promise<void>>(Promise.resolve())
  const photosRef = useRef<DraftPhoto[]>([])
  photosRef.current = photos

  const ensureDraft = useCallback(async (): Promise<string> => {
    if (draftRef.current) return draftRef.current
    const job = await createDraft({ ...(menuName ? { menuName } : {}), ...(menuGroupId ? { menuGroupId } : {}) })
    draftRef.current = job.id
    setDraftId(job.id)
    onDraftCreated?.(job.id)
    return job.id
  }, [menuName, menuGroupId, onDraftCreated])

  /** Replace the on-screen pages with the server's draft (resume, or after the phone added pages). */
  const hydrate = useCallback((job: AiSnapJobView) => {
    setPhotos((prev) => {
      const localOnly = prev.filter((p) => p.state === 'uploading' || p.state === 'error')
      const known = new Map(prev.map((p) => [p.remoteUrl, p]))
      return [...job.pages.map((pg) => known.get(pg.ref) ?? fromPage(pg.ref)), ...localOnly]
    })
  }, [])

  const syncFromServer = useCallback(async () => {
    if (!draftRef.current) return
    try {
      const job = await fetchAiSnapJob(draftRef.current)
      if (job) hydrate(job)
    } catch {
      /* a failed refresh keeps what is on screen */
    }
  }, [hydrate])

  // Resume: load the draft the URL/list pointed at. A missing/expired one starts a fresh session.
  useEffect(() => {
    if (!initialDraftId) return
    let cancelled = false
    fetchAiSnapJob(initialDraftId)
      .then((job) => {
        if (cancelled) return
        if (!job || job.status !== 'draft') {
          draftRef.current = null
          setDraftId(null)
          setGone(true)
        } else hydrate(job)
      })
      .catch(() => {
        if (cancelled) return
        draftRef.current = null
        setDraftId(null)
        setGone(true)
      })
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [initialDraftId, hydrate])

  const patch = (id: string, change: Partial<DraftPhoto>) => setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...change } : p)))

  const uploadOne = useCallback(
    async (photo: DraftPhoto) => {
      if (!photo.file) return
      patch(photo.id, { state: 'uploading', progress: 0 })
      try {
        const draft = await ensureDraft()
        const url = await presignAndUpload(photo.file, 'aisnap', { onProgress: (f) => patch(photo.id, { progress: f }) })
        await addDraftPage(draft, url)
        patch(photo.id, { remoteUrl: url, state: 'checking', progress: 1 })
      } catch (e) {
        if (e instanceof ApiError && e.code === 'SV-SNAP-ERR-0004') {
          // The draft is full (10 pages): drop this tile and say so, instead of a vague "upload failed".
          setPhotos((prev) => prev.filter((p) => p.id !== photo.id))
          setNotice('You can add up to 10 pages. Remove one to add another.')
          return
        }
        patch(photo.id, { state: 'error' })
        return
      }
      // Advisory sharpness verdict (images only; a PDF has none).
      if (isPdf(photo.file)) patch(photo.id, { state: 'good' })
      else void isBlurry(photo.file).then((b) => patch(photo.id, { state: b ? 'blurry' : 'good' }))
    },
    [ensureDraft],
  )

  /** Add files: each shows at once, uploads in turn, and is saved on the draft when its upload finishes. */
  const addFiles = useCallback(
    (files: File[]) => {
      const fresh: DraftPhoto[] = files.map((file) => ({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        file,
        previewUrl: isPdf(file) ? null : URL.createObjectURL(file),
        state: 'uploading',
        progress: 0,
      }))
      setPhotos((prev) => [...prev, ...fresh])
      for (const p of fresh) queue.current = queue.current.then(() => uploadOne(p))
    },
    [uploadOne],
  )

  /**
   * Pages that exist OUTSIDE this draft (a phone handoff that couldn't attach to it — e.g. the draft didn't exist yet, or
   * the session predates it): register each on the draft so nothing the phone sent is lost, then show the server's list.
   */
  const mergeRemote = useCallback(
    async (urls: string[]) => {
      const have = new Set(photosRef.current.map((p) => p.remoteUrl).filter(Boolean))
      const missing = urls.filter((u) => !have.has(u))
      if (missing.length > 0) {
        try {
          const draft = await ensureDraft()
          for (const u of missing) {
            try {
              await addDraftPage(draft, u)
            } catch (e) {
              if (e instanceof ApiError && e.code === 'SV-SNAP-ERR-0004') {
                setNotice('You can add up to 10 pages. Remove one to add another.')
                break
              }
            }
          }
        } catch {
          setNotice('We couldn’t save the photos from your phone. Try again.')
        }
      }
      await syncFromServer()
    },
    [ensureDraft, syncFromServer],
  )

  /** Retry a failed upload. */
  const retryUpload = useCallback(
    (id: string) => {
      const p = photosRef.current.find((x) => x.id === id)
      if (p) queue.current = queue.current.then(() => uploadOne(p))
    },
    [uploadOne],
  )

  /** Server page index of a saved photo = how many saved photos come before it (the server keeps the same order). */
  const serverIndex = (id: string): number => {
    const saved = photosRef.current.filter((p) => p.remoteUrl)
    return saved.findIndex((p) => p.id === id)
  }

  const remove = useCallback(async (id: string) => {
    const idx = serverIndex(id)
    setPhotos((prev) => prev.filter((p) => p.id !== id))
    if (idx >= 0 && draftRef.current) {
      try {
        await removeDraftPage(draftRef.current, idx)
      } catch {
        await syncFromServer() // the server disagreed — show what it has
      }
    }
  }, [syncFromServer])

  const reorder = useCallback(
    async (ids: string[]) => {
      const before = photosRef.current
      const saved = before.filter((p) => p.remoteUrl)
      const byId = new Map(before.map((p) => [p.id, p]))
      setPhotos(ids.map((i) => byId.get(i)).filter((p): p is DraftPhoto => Boolean(p)))
      if (!draftRef.current || saved.length === 0) return
      // new server order = the saved photos in the new on-screen order, expressed as their OLD server indexes
      const order = ids.filter((i) => byId.get(i)?.remoteUrl).map((i) => saved.findIndex((p) => p.id === i))
      try {
        await reorderDraftPages(draftRef.current, order)
      } catch {
        await syncFromServer()
      }
    },
    [syncFromServer],
  )

  /** Send the draft to be read. */
  const submit = useCallback(
    async (opts: { hint?: string } = {}): Promise<AiSnapJobView> => {
      await queue.current // let any upload still in flight finish first
      if (!draftRef.current) throw new Error('Add at least one photo.')
      return submitDraft(draftRef.current, { ...(menuName ? { menuName } : {}), ...(menuGroupId ? { menuGroupId } : {}), ...opts })
    },
    [menuName, menuGroupId],
  )

  const uploading = photos.some((p) => p.state === 'uploading')
  const failed = photos.some((p) => p.state === 'error')
  const savedCount = photos.filter((p) => p.remoteUrl).length

  return { draftId, ensureDraft, notice, clearNotice: () => setNotice(null), mergeRemote, photos, loading, gone, addFiles, retryUpload, remove, reorder, submit, syncFromServer, uploading, failed, savedCount }
}
