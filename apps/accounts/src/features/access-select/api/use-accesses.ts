import { useMutation } from '@tanstack/react-query'
import type { AccessesView } from '@servd/core'
import { authorize, listAccesses } from '@servd/api'
import type { AuthorizeResult, HandoffApp } from '@servd/api'

/**
 * Access-selection mutations (sprint 021 F3, direct-mode login). TanStack only — the constitution bans
 * `useEffect + fetch`.
 *
 * `useListAccesses`: `POST /auth/accesses {email, code}` — verify one OTP, return every access the
 * identity holds + a short-lived identity token.
 * `usePickAccess`: `POST /auth/authorize {identityToken, businessId, target, redirectUri}` — mint the
 * one-time handoff code for the chosen access without re-entering the OTP. The caller then hard-redirects
 * to `redirectUri?code=…`, exactly like the app→accounts→back path.
 */

export function useListAccesses() {
  return useMutation<AccessesView, unknown, { email: string; code: string }>({
    mutationFn: (input) => listAccesses(input),
  })
}

export function usePickAccess() {
  return useMutation<
    AuthorizeResult,
    unknown,
    { identityToken: string; businessId: string; target: HandoffApp; redirectUri: string }
  >({
    mutationFn: (input) => authorize(input),
  })
}
