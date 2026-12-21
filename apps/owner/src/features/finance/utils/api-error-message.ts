import { ApiError } from '@servd/core'

/** The backend's per-branch code for "this payout account already exists" (SV-PO-ERR-0024). */
export const ACCOUNT_DUPLICATE_CODE = 'SV-PO-ERR-0024'

/** An ApiError carries its own user-facing message; anything else means the request never reached the server. */
export function apiErrorMessage(err: unknown): string | undefined {
  if (!err) return undefined
  if (err instanceof ApiError) return err.message
  return 'Couldn’t reach the server. Check your connection and try again.'
}

export function isApiErrorCode(err: unknown, code: string): boolean {
  return err instanceof ApiError && err.code === code
}
