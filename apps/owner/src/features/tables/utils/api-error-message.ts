import { ApiError, resolveError } from '@servd/core'

/** A user-facing message for any thrown value: an ApiError carries its own, anything else means the
 * request never reached the server. */
export function apiErrorMessage(err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (err instanceof ApiError) return resolveError(err).message
  return err ? 'Couldn’t reach the server. Check your connection and try again.' : fallback
}
