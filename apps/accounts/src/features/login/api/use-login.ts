import { useMutation } from '@tanstack/react-query'
import type { ChallengeView } from '@servd/core'
import { apiClient, authorize, EP } from '@servd/api'
import type { AuthorizeResult, HandoffApp } from '@servd/api'

/**
 * Accounts login mutations (TanStack — the frontend constitution bans bare `useEffect + fetch`).
 *
 * `useLoginStart` initiates the OTP (`POST /auth/login {email}` → `ChallengeView`).
 * `useAuthorize` verifies the OTP AND mints the one-time handoff code in a single backend call
 * (`POST /auth/authorize {email, code, target, redirectUri}` → `{ code, redirectUri }`); the caller
 * then hard-redirects the browser to `redirectUri?code=…`. Both run before any token exists, so the
 * shared `authorize()` client already sets `skipAuth`, and the login-start call passes it explicitly.
 */

export function useLoginStart() {
  return useMutation({
    mutationFn: (email: string) =>
      apiClient.post<ChallengeView>(EP.AUTH_LOGIN, { email }, { skipAuth: true }),
  })
}

export function useAuthorize() {
  return useMutation<
    AuthorizeResult,
    unknown,
    { email: string; code: string; target: HandoffApp; redirectUri: string }
  >({
    mutationFn: (input) => authorize(input),
  })
}
