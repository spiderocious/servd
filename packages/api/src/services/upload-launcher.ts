import { apiClient } from './api-client'
import { EP } from '../constants/endpoints'

/**
 * POST /owner/uploads request (FLAG-14). `kind` is a logical bucket the storage provider uses to
 * namespace object keys and enforce a per-kind size/type policy — the backend allow-lists
 * `menu-photo` | `logo` | `avatar` | `aisnap` (see upload.service.go). `contentType`/`filename`
 * describe the file being uploaded.
 */
export interface PresignReq {
  kind: string
  contentType: string
  filename: string
}

/**
 * POST /owner/uploads response. Upload the file with `method` to `uploadUrl` using `headers`, then
 * use `publicUrl` as the stored reference (e.g. saved as a business `logoUrl`, or an AI-Snap image
 * ref). The dev mock storage provider returns a `https://mock.blob/...` host that isn't a real
 * reachable endpoint — `isMockUploadUrl` detects it and the PUT is skipped.
 */
export interface PresignView {
  uploadUrl: string
  method: string
  headers: Record<string, string>
  objectRef: string
  publicUrl: string
  expiresInSeconds: number
}

/** True when a presigned/public URL points at the backend's dev mock storage (`https://mock.blob/…`)
 * rather than a real, reachable object store. Parallels `payment-launcher`'s `isMockUrl`. */
export function isMockUploadUrl(url: string): boolean {
  return url.startsWith('https://mock.blob/')
}

/**
 * Upload a file to a presigned target. Against the mock storage provider the URL isn't reachable, so
 * the PUT is skipped (a no-op, per the backend's own doc on `MockStorage.PresignUpload`) and the
 * caller uses the presign's `publicUrl` right away.
 */
export async function uploadToPresignedTarget(
  file: File,
  target: Pick<PresignView, 'uploadUrl' | 'method' | 'headers'>,
): Promise<void> {
  if (isMockUploadUrl(target.uploadUrl)) return
  const res = await fetch(target.uploadUrl, {
    method: target.method,
    headers: target.headers,
    body: file,
  })
  if (!res.ok) throw new Error(`Upload failed (${res.status})`)
}

/**
 * The general-purpose image-upload flow in one call: presign via `POST /owner/uploads` for `kind`,
 * PUT the file to the returned target (skipped for mock storage), and return the stored `publicUrl`.
 * Callers then persist that URL wherever it belongs (a business `logoUrl`, an AI-Snap image ref, …).
 * Throws if the presign fails or the upload PUT is rejected.
 */
export async function presignAndUpload(file: File, kind: string): Promise<string> {
  const presign = await apiClient.post<PresignView>(EP.OWNER_UPLOADS, {
    kind,
    // The backend requires a non-empty contentType; a File from some sources has an empty `type`.
    contentType: file.type || 'application/octet-stream',
    filename: file.name,
  } satisfies PresignReq)
  if (!presign) throw new Error('Could not start the upload.')
  await uploadToPresignedTarget(file, presign)
  return presign.publicUrl
}
