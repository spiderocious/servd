import { ApiError } from '@servd/core'
import type { ApiEnvelope, AuthTokens } from '@servd/core'
import { ENV } from '../config/env'
import { EP } from '../constants/endpoints'
import { tokenStore } from './token-store'
import { MockErrorSignal, resolveMock } from '../mock/mock-registry'
import { getShared } from './global-singleton'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
  /** Sets Idempotency-Key. Required by the caller for charge/cash/refund/payout mutations — a
   * fresh UUID per action, reused only on a genuine retry of that same action. */
  idempotencyKey?: string
  /** Skip the Authorization header and the 401-refresh-retry dance (public/guest routes). */
  skipAuth?: boolean
  /** Extra request headers (e.g. `X-Servd-App` on the cross-app /auth/exchange). Merged last, so a
   * caller can set a header the client doesn't know about without touching the client. */
  headers?: Record<string, string>
}

// Single-flight refresh with a short result cache. The backend ROTATES the refresh token on every
// /auth/refresh and invalidates the previous one, so if two 401s are not perfectly overlapping, the
// second would otherwise launch a *new* refresh with the already-consumed token → 401 → spurious
// logout. This bites on boot (StrictMode double-invokes the restore effect) and in prod (a screen
// firing several queries in parallel whose access token just expired). Caching the resolved result
// for a brief window lets a near-simultaneous second 401 reuse the just-succeeded refresh instead of
// re-refreshing with a dead token. `refreshing` dedupes in-flight calls; `lastRefresh` dedupes calls
// that arrive just after one settled.
//
// CRITICAL: this state lives on the process-global bucket, NOT module scope. @servd/api can evaluate
// twice under Vite + StrictMode's remount (see global-singleton.ts); a module-level `let` would be
// duplicated, so the second module instance's guards would be empty and re-refresh with a consumed
// token. Anchoring on globalThis means both instances share ONE `refreshing` / `lastRefresh`.
interface RefreshState {
  refreshing: Promise<boolean> | null
  lastRefresh: { at: number; ok: boolean } | null
}
function refreshState(): RefreshState {
  const shared = getShared() as { auth?: RefreshState }
  if (!shared.auth) shared.auth = { refreshing: null, lastRefresh: null }
  return shared.auth
}
// How long a just-completed refresh result is reused. Long enough to absorb a second 401 wave that
// trails the first (StrictMode remount, or a burst of parallel queries), short enough that a genuine
// later expiry still triggers a real refresh.
const REFRESH_RESULT_TTL_MS = 3000

// Cross-TAB serialisation (QA 2026-12-31). The in-tab guards above cannot see another tab: opening several tabs
// at once (restoring a browser session, middle-clicking links) made each tab refresh with the SAME stored token,
// and the server (rightly) treats a second use of a rotated token as theft and revokes the whole session — so
// every tab was logged out. Web Locks make the tabs take turns; the refresh token is re-read from localStorage
// INSIDE the lock, so the later tab uses the token the earlier tab just rotated and stored. No-op (old behaviour)
// where Web Locks do not exist.
const REFRESH_LOCK = 'servd-refresh-token'

async function doRefresh(): Promise<boolean> {
  const locks = typeof navigator !== 'undefined' ? navigator.locks : undefined
  if (locks && typeof locks.request === 'function') return locks.request(REFRESH_LOCK, () => doRefreshLocked())
  return doRefreshLocked()
}

async function doRefreshLocked(): Promise<boolean> {
  const state = refreshState()
  // Reuse a very recent result instead of refreshing again with a now-rotated (consumed) token.
  if (state.lastRefresh && Date.now() - state.lastRefresh.at < REFRESH_RESULT_TTL_MS)
    return state.lastRefresh.ok
  const refreshToken = tokenStore.getRefreshToken()
  if (!refreshToken) return false
  try {
    const res = await fetch(`${ENV.API_BASE_URL}/api/v1${EP.AUTH_REFRESH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    // POST /auth/refresh's envelope wraps { tokens, user } just like signup/login, NOT a bare
    // { accessToken } — confirmed live. It also rotates the refresh token on every use, so the new
    // one must be persisted too, or the next refresh attempt fails with a stale/already-used token.
    const envelope = (await res.json().catch(() => null)) as ApiEnvelope<{ tokens: AuthTokens }> | null
    const ok = res.ok && !!envelope?.ok && !!envelope.data
    if (ok) {
      tokenStore.setTokens(envelope!.data!.tokens)
      state.lastRefresh = { at: Date.now(), ok: true }
    } else if (!(state.lastRefresh?.ok && Date.now() - state.lastRefresh.at < REFRESH_RESULT_TTL_MS)) {
      // A failed refresh records the verdict ONLY if it isn't shadowing a still-fresh success. Two
      // racing refreshes consume the rotated token in sequence: the first succeeds and rotates, the
      // second sends the now-dead token and gets a legitimate reject. That reject must not overwrite
      // the recent success, or the caller would log out despite a live, just-rotated session.
      state.lastRefresh = { at: Date.now(), ok: false }
    }
    return ok
  } catch {
    // A transport failure is NOT a definitive "session dead" — do not cache it, so a retry after a
    // transient network blip can still refresh. Only a real server verdict (above) is remembered.
    return false
  }
}

/**
 * Mock path: when `ENV.USE_MOCK` is on, resolve from the mock registry with simulated latency and
 * the exact envelope semantics of the live path — success resolves `data`, an error fixture throws
 * a real `ApiError`. Every hook/SSE consumer is identical either way; flip `VITE_USE_MOCK=false`
 * to go live. The 401-refresh dance is a live-only concern, so it is skipped here (a mock can still
 * model an auth error by throwing one, which surfaces as a normal ApiError).
 */
async function mockRequest<T>(method: HttpMethod, path: string, body: unknown, headers?: Record<string, string>): Promise<T> {
  try {
    return await resolveMock<T>(method, path, body, headers)
  } catch (err) {
    if (err instanceof MockErrorSignal) {
      const e = err.error
      throw new ApiError({
        status: e.status,
        code: e.code,
        message: e.message,
        severity: e.severity,
        fields: e.fields,
      })
    }
    throw err
  }
}

async function request<T>(
  method: HttpMethod,
  path: string,
  body: unknown,
  options: RequestOptions,
  isRetry = false,
): Promise<T> {
  if (ENV.USE_MOCK) return mockRequest<T>(method, path, body, options.headers)

  // The admin console is a separate realm: `/admin/*` (except the public login endpoints, which pass
  // skipAuth) carries the admin token, never the owner/staff access token. Admin has no refresh
  // token, so the 401→refresh→retry dance below is owner/staff-only.
  const isAdminPath = path.startsWith('/admin/') || path === '/admin'
  // The referral partner app (aud:partner) is likewise a separate realm: authed `/partner/*` paths
  // carry the partner token. The public sign-up/login endpoints pass skipAuth, so they are unaffected.
  const isPartnerPath = path.startsWith('/partner/') || path === '/partner'

  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (!options.skipAuth) {
    const token = isAdminPath
      ? tokenStore.getAdminToken()
      : isPartnerPath
        ? tokenStore.getPartnerToken()
        : tokenStore.getAccessToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }
  if (options.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey
  if (options.headers) Object.assign(headers, options.headers)

  const response = await fetch(`${ENV.API_BASE_URL}/api/v1${path}`, {
    method,
    credentials: 'include',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const envelope = (await response.json().catch(() => null)) as ApiEnvelope<T> | null

  if (!envelope) {
    throw new ApiError({
      status: response.status,
      code: 'SV-REQ-ERR-0500',
      message: 'The server returned an unreadable response.',
      severity: 'server-fault',
    })
  }

  if (envelope.ok) {
    if (envelope.trace_id) console.debug(`[api] ${method} ${path} ok trace_id=${envelope.trace_id}`)
    return envelope.data as T
  }

  console.debug(`[api] ${method} ${path} failed code=${envelope.code} trace_id=${envelope.trace_id}`)

  const isUnauthorized = envelope.code === 'SV-AUTH-ERR-0001'
  if (isUnauthorized && !options.skipAuth) {
    if (isAdminPath) {
      // Admin has no refresh token — a 401 means the session is gone; drop it and let the admin
      // auth context bounce to the admin login (it subscribes to the store).
      tokenStore.clearAdmin()
    } else if (!isRetry) {
      const state = refreshState()
      state.refreshing ??= doRefresh().finally(() => {
        state.refreshing = null
      })
      const refreshed = await state.refreshing
      if (refreshed) {
        return request<T>(method, path, body, options, true)
      }
      // The refresh verdict was a real failure (not a transport blip — those aren't cached). Before
      // clearing the session, tolerate a very recent *successful* refresh: under StrictMode's
      // double-invoke (and in prod when a burst of parallel queries all 401 at once), one request can
      // reach a `doRefresh` that races the token rotation and sees a now-consumed refresh token → the
      // backend rejects it → `ok:false`. If another request refreshed successfully within the TTL
      // window, this request's 401 is stale: retry it with the fresh token instead of logging out.
      if (state.lastRefresh?.ok && Date.now() - state.lastRefresh.at < REFRESH_RESULT_TTL_MS) {
        return request<T>(method, path, body, options, true)
      }
      tokenStore.clear()
    }
  }

  throw new ApiError({
    status: response.status,
    code: envelope.code,
    message: envelope.message,
    severity: envelope.severity,
    fields: envelope.fields,
    traceId: envelope.trace_id,
  })
}

export const apiClient = {
  get: <T>(path: string, options: RequestOptions = {}) => request<T>('GET', path, undefined, options),
  post: <T>(path: string, body: unknown, options: RequestOptions = {}) =>
    request<T>('POST', path, body, options),
  put: <T>(path: string, body: unknown, options: RequestOptions = {}) =>
    request<T>('PUT', path, body, options),
  patch: <T>(path: string, body: unknown, options: RequestOptions = {}) =>
    request<T>('PATCH', path, body, options),
  // DELETE may carry a body (e.g. a type-the-name confirmation for a destructive delete). `body` is
  // optional and defaults to undefined, so every existing path-only caller is unaffected.
  delete: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    request<T>('DELETE', path, body, options),
}
