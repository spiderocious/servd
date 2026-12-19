import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  AiSnapJobView,
  AiSnapSelection,
  PresignView,
} from '../types/aisnap'

/**
 * True when a presigned/public URL points at the backend's dev mock storage (`https://mock.blob/...`)
 * rather than a real object store. Mirrors frontend/src/shared/services/upload-launcher.ts.
 */
export function isMockUploadUrl(url: string): boolean {
  return url.startsWith('https://mock.blob/')
}

/**
 * Upload a file to a presigned target. Against the mock storage provider the URL isn't reachable, so
 * the PUT is skipped (a no-op) and the caller uses the presign's `publicUrl` right away.
 */
export async function uploadToPresignedTarget(
  file: File,
  target: { uploadUrl: string; method: string; headers: Record<string, string> },
): Promise<void> {
  if (isMockUploadUrl(target.uploadUrl)) return
  const res = await fetch(target.uploadUrl, { method: target.method, headers: target.headers, body: file })
  if (!res.ok) throw new Error(`Upload failed (${res.status})`)
}

/**
 * Presign + upload each photo, then create a real AI Snap job from the resulting image refs. Returns
 * the created job (synchronous mock vision ⇒ already `review`). Sequential by design: a presign per
 * file, each followed by its upload.
 */
export async function analysePhotos(
  files: File[],
  opts: { menuGroupId?: string; branchId?: string } = {},
): Promise<AiSnapJobView> {
  const imageRefs: string[] = []
  for (const file of files) {
    const presign = await apiClient.post<PresignView>(EP.OWNER_UPLOADS, {
      kind: 'aisnap',
      contentType: file.type || 'application/octet-stream',
      filename: file.name,
    })
    if (!presign) throw new Error('Could not start the upload.')
    await uploadToPresignedTarget(file, presign)
    imageRefs.push(presign.publicUrl)
  }
  const job = await apiClient.post<AiSnapJobView>(EP.OWNER_AISNAP_JOBS, {
    imageRefs,
    menuGroupId: opts.menuGroupId,
    branchId: opts.branchId,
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
