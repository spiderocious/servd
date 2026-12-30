import { useQuery } from '@tanstack/react-query'
import { apiClient, EP, presignAndUpload } from '@servd/api'
import type { AiSnapJobView, AiSnapSelection } from '../types/aisnap'

/**
 * Presign + upload each photo, then create a real AI Snap job from the resulting image refs. Returns
 * the created job (synchronous mock vision ⇒ already `review`). Sequential by design: a presign per
 * file, each followed by its upload. The presign/upload flow is the shared `presignAndUpload`
 * (`@servd/api`), the same helper the settings logo upload uses.
 */
export async function analysePhotos(
  files: Array<File | string>,
  opts: { menuGroupId?: string; branchId?: string; menuName?: string } = {},
): Promise<AiSnapJobView> {
  const imageRefs: string[] = []
  for (const file of files) {
    // A string is already-uploaded (a photo the phone sent); a File is uploaded now.
    imageRefs.push(typeof file === 'string' ? file : await presignAndUpload(file, 'aisnap'))
  }
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_JOBS, {
    imageRefs,
    menuGroupId: opts.menuGroupId,
    branchId: opts.branchId,
    menuName: opts.menuName,
  })
  if (!job) throw new Error('Could not analyse those photos.')
  return job
}

/** Poll one AI Snap job. The processing screen watches `status` to advance. */
export function useAiSnapJob(jobId: string | undefined, poll: boolean) {
  return useQuery({
    queryKey: ['owner', 'aisnap', 'job', jobId] as const,
    queryFn: () => apiClient.get<AiSnapJobView>(EP.OWNER_AISNAP_JOB(jobId as string)),
    enabled: Boolean(jobId),
    refetchInterval: poll ? 1500 : false,
  })
}

/** Load one AI Snap job once (the review screen). */
export function fetchAiSnapJob(jobId: string): Promise<AiSnapJobView | null> {
  return apiClient.get<AiSnapJobView>(EP.OWNER_AISNAP_JOB(jobId))
}

/** Publish the chosen extracted dishes. */
export function publishAiSnapJob(jobId: string, selections: AiSnapSelection[]): Promise<unknown> {
  return apiClient.post(EP.OWNER_AISNAP_JOB_PUBLISH(jobId), { selections })
}

/* ── Draft photo sessions (C-05): photos are saved as they are added, so a refresh or crash loses nothing ── */

export async function createDraft(opts: { menuName?: string; menuGroupId?: string; branchId?: string } = {}): Promise<AiSnapJobView> {
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_DRAFTS, opts)
  if (!job) throw new Error('Could not start a photo session.')
  return job
}

export async function addDraftPage(draftId: string, ref: string): Promise<AiSnapJobView> {
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_DRAFT_PAGES(draftId), { ref })
  if (!job) throw new Error('Could not save that page.')
  return job
}

export async function removeDraftPage(draftId: string, index: number): Promise<AiSnapJobView> {
  const job = await apiClient.delete<AiSnapJobView>(EP.OWNER_AISNAP_DRAFT_PAGE(draftId, index))
  if (!job) throw new Error('Could not remove that page.')
  return job
}

export async function reorderDraftPages(draftId: string, order: number[]): Promise<AiSnapJobView> {
  const job = await apiClient.put<AiSnapJobView>(EP.OWNER_AISNAP_DRAFT_ORDER(draftId), { order })
  if (!job) throw new Error('Could not reorder the pages.')
  return job
}

/** Send the draft to be read (same async path as a direct job). */
export async function submitDraft(draftId: string, opts: { menuName?: string; menuGroupId?: string; hint?: string } = {}): Promise<AiSnapJobView> {
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_DRAFT_SUBMIT(draftId), opts)
  if (!job) throw new Error('Could not read those photos.')
  return job
}

export function discardDraft(draftId: string): Promise<unknown> {
  return apiClient.delete(EP.OWNER_AISNAP_DRAFT(draftId))
}

/** Re-read a FAILED job from its stored pages — no re-upload. */
export async function retryJob(jobId: string): Promise<AiSnapJobView> {
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_JOB_RETRY(jobId), {})
  if (!job) throw new Error('Could not try again.')
  return job
}
