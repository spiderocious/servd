import { apiClient } from '../services/api-client'
import { EP } from '../constants/endpoints'

export interface SupportRequestInput {
  name: string
  contact: string
  topic: string
  message: string
  /** Auto-attached error details (code · url · browser · time). */
  context?: string
  /** Public upload URLs of up to 3 screenshots. */
  attachments?: string[]
  /** Which app sent it: owner | waiter | kitchen | guest | admin | accounts. */
  sourceApp: string
}

export interface SupportRequestResult {
  /** The human reference, e.g. `SV-2481`. */
  ref: string
  name: string
  /** The ticket id when the sender is signed in (the panel opens its thread). */
  id?: string
}

/** Sends a contact-support request (public endpoint, so it works signed out). Throws an `ApiError`
 * carrying the server's message on failure. Deliberately a plain async function, not a react-query
 * hook, so the dialog also works from an ErrorBoundary fallback that sits above the QueryClient. */
export async function submitSupportRequest(input: SupportRequestInput): Promise<SupportRequestResult> {
  const res = await apiClient.post<SupportRequestResult>(EP.SUPPORT_REQUESTS, input)
  if (!res) throw new Error('We couldn’t send that. Please try again.')
  return res
}
