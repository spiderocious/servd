import type { AuthTokens, AuthUser, AccessesView } from '@servd/core'
import { apiClient } from '../services/api-client'
import { EP } from '../constants/endpoints'

/**
 * Cross-app login handoff client (sprint 011). The accounts app collects a verified OTP and calls
 * `authorize()` to mint a one-time code; the target app's `/auth/callback` route calls `exchange()`
 * to burn that code for the real token pair. Both are PUBLIC (no access token yet) → `skipAuth`.
 *
 * The backend reads two things server-side for `exchange`, never from the body: the client IP (IP-bind)
 * and the `X-Servd-App` header (the exchanging app's slug, audience-bound). So `exchange` MUST send that
 * header; the body carries only `{ code }`.
 */

/** App slugs the handoff understands (maps to the backend audience: owner→owner, kitchen/waiter→staff).
 * Admin is NOT part of the handoff — it logs in in-app. */
export type HandoffApp = 'owner' | 'kitchen' | 'waiter'

/** POST /auth/authorize — mint a one-time code for `target`, redirecting to `redirectUri`. Called by
 * the accounts app after it has verified the user's OTP. Returns the opaque code + the (validated)
 * redirect the browser should go to next. */
export interface AuthorizeResult {
  code: string
  redirectUri: string
  /**
   * When the signed-in account's role doesn't match the app it tried to open, the server still mints a
   * code (bound to the account's real audience) and names the app it SHOULD open here. The accounts
   * front door maps this slug → that app's callback URL (from its own env) and redirects there, showing
   * "Signing you in as <displayName> (<roleName>)…". Empty/absent on a normal, matching sign-in.
   */
  correctedTarget?: HandoffApp
  roleName?: string
  displayName?: string
}

/** Authorize input: EITHER the legacy OTP path ({email, code}) OR the direct-mode pick
 * ({identityToken, businessId}) from the access-selection screen (sprint 021 F3). `businessId` also
 * selects which membership when an identity has several (multi-business/multi-role). */
export type AuthorizeInput =
  | { email: string; code: string; target: HandoffApp; redirectUri: string; businessId?: string }
  | { identityToken: string; businessId: string; target: HandoffApp; redirectUri: string }

export function authorize(input: AuthorizeInput): Promise<AuthorizeResult> {
  return apiClient.post<AuthorizeResult>(EP.AUTH_AUTHORIZE, input, { skipAuth: true })
}

/** POST /auth/accesses (sprint 021 F3, direct-mode login): verify one OTP, then list every access the
 * identity holds + a short-lived identity token the picker uses to authorize each pick. Public (no
 * token yet) → skipAuth. */
export function listAccesses(input: { email: string; code: string }): Promise<AccessesView> {
  return apiClient.post<AccessesView>(EP.AUTH_ACCESSES, input, { skipAuth: true })
}

/** GET /auth/me/accesses (sprint 021 F8, in-app switcher): the AUTHENTICATED identity's accesses (no
 * OTP; resolved from the session). Returns the same shape as listAccesses, including a short-lived
 * identity token the switcher uses to hand off to another restaurant/app via authorize(). */
export function myAccesses(): Promise<AccessesView> {
  return apiClient.get<AccessesView>(EP.AUTH_MY_ACCESSES)
}

/** POST /auth/exchange — trade a one-time code for the real token pair + user. `app` is sent as the
 * `X-Servd-App` header (the backend audience-binds the code to it); the body carries only the code.
 * Called by the target app's `/auth/callback` route. */
export interface ExchangeResult {
  tokens: AuthTokens
  user: AuthUser
}

/** In-flight/settled exchanges by code. The code is SINGLE-USE server-side (GETDEL), so a second POST
 * with the same code always 401s. Sharing one promise per code makes the exchange idempotent in the
 * browser: any remount, StrictMode double-invoke or duplicate hook instance reuses the first request
 * instead of spending the code twice. A failed exchange is evicted so the user can retry. */
const exchanges = new Map<string, Promise<ExchangeResult>>()

export function exchange(code: string, app: HandoffApp): Promise<ExchangeResult> {
  const key = `${app}:${code}`
  const existing = exchanges.get(key)
  if (existing) return existing
  const pending = apiClient
    .post<ExchangeResult>(EP.AUTH_EXCHANGE, { code }, { skipAuth: true, headers: { 'X-Servd-App': app } })
    .catch((err: unknown) => {
      exchanges.delete(key)
      throw err
    })
  exchanges.set(key, pending)
  return pending
}
