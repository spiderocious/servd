import { useMutation } from '@tanstack/react-query'
import type { AuthTokens, AuthUser, ChallengeView } from '@servd/core'
import { apiClient, EP } from '@servd/api'

/**
 * Accounts signup mutations (TanStack — the constitution bans bare `useEffect + fetch`).
 *
 * `/auth/signup` is two-phase on ONE path, dispatched by the backend on the presence of `code`:
 *   - `useSignupStart`: `{email}` only → initiates the OTP, returns `ChallengeView`.
 *   - `useSignupComplete`: full body + `code` + handoff `{target, redirectUri}` → provisions the
 *     Business + owner, starts the trial, and (because handoff context is supplied) returns a
 *     `handoffCode` the accounts app redirects into the owner app's `/auth/callback`. The `tokens`
 *     in the response belong to the owner origin and are ignored here — we use the code, not them.
 */

export interface SignupCompleteBody {
  businessName: string
  ownerName: string
  email: string
  phone: string
  type: string
  /** NG state + LGA NAMES for the new business's default branch (backend sets them at provisioning). */
  state: string
  lga: string
  code: string
  target: 'owner'
  redirectUri: string
}

export interface SignupTokenView {
  tokens: AuthTokens
  user: AuthUser
  handoffCode?: string
}

export function useSignupStart() {
  return useMutation({
    mutationFn: (email: string) =>
      apiClient.post<ChallengeView>(EP.AUTH_SIGNUP, { email }, { skipAuth: true }),
  })
}

export function useSignupComplete() {
  return useMutation({
    mutationFn: (body: SignupCompleteBody) =>
      apiClient.post<SignupTokenView>(EP.AUTH_SIGNUP, body, { skipAuth: true }),
  })
}
