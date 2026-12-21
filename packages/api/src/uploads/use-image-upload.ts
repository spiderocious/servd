import { useMutation } from '@tanstack/react-query'
import { ApiError, resolveError } from '@servd/core'
import { presignAndUpload } from '../services/upload-launcher'

/** The backend's allow-listed upload kinds (see upload.service.go). */
export type ImageUploadKind = 'menu-photo' | 'logo' | 'avatar' | 'aisnap'

export interface ImageUpload {
  /**
   * Presign + PUT the file and resolve to its public URL, or `null` if it failed (the reason is then in
   * `errorMessage`). Never rejects, so a UI handler can `await` it without its own try/catch.
   */
  upload: (file: File) => Promise<string | null>
  isUploading: boolean
  /** Human message for the last failure, or `null`. Cleared on the next attempt or `reset()`. */
  errorMessage: string | null
  reset: () => void
}

/**
 * Upload one image to object storage via the shared presign flow, as a react-query mutation (so loading
 * and error state are owned by react-query, not hand-rolled `useState`). Callers persist the returned
 * public URL wherever it belongs (e.g. a menu item's `photoUrl`).
 */
export function useImageUpload(kind: ImageUploadKind): ImageUpload {
  const mutation = useMutation({ mutationFn: (file: File) => presignAndUpload(file, kind) })

  async function upload(file: File): Promise<string | null> {
    try {
      return await mutation.mutateAsync(file)
    } catch {
      // Not swallowed: the failure is held by the mutation and surfaced as `errorMessage`.
      return null
    }
  }

  const err = mutation.error
  const errorMessage = !err
    ? null
    : err instanceof ApiError
      ? resolveError(err).message
      : 'Could not upload that photo. Please try again.'

  return { upload, isUploading: mutation.isPending, errorMessage, reset: mutation.reset }
}
