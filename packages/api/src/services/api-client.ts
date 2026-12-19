import { ApiError } from '@servd/core'
import type { ApiEnvelope, AuthTokens } from '@servd/core'
import { ENV } from '../config/env'
import { EP } from '../constants/endpoints'
import { tokenStore } from './token-store'
import { MockErrorSignal, resolveMock } from '../mock/mock-registry'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
  /** Sets Idempotency-Key. Required by the caller for charge/cash/refund/payout mutations — a
   * fresh UUID per action, reused only on a genuine retry of that same action. */
  idempotencyKey?: string
  /** Skip the Authorization header and the 401-refresh-retry dance (public/guest routes). */
  skipAuth?: boolean
}

let refreshing: Promise<boolean> | null = null

async function doRefresh(): Promise<boolean> {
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
    if (!res.ok || !envelope?.ok || !envelope.data) return false
    tokenStore.setTokens(envelope.data.tokens)
    return true
  } catch {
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
async function mockRequest<T>(method: HttpMethod, path: string, body: unknown): Promise<T> {
  try {
    return await resolveMock<T>(method, path, body)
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
  if (ENV.USE_MOCK) return mockRequest<T>(method, path, body)

  // The admin console is a separate realm: `/admin/*` (except the public login endpoints, which pass
  // skipAuth) carries the admin token, never the owner/staff access token. Admin has no refresh
  // token, so the 401→refresh→retry dance below is owner/staff-only.
  const isAdminPath = path.startsWith('/admin/') || path === '/admin'

  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (!options.skipAuth) {
    const token = isAdminPath ? tokenStore.getAdminToken() : tokenStore.getAccessToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }
  if (options.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey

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
      refreshing ??= doRefresh().finally(() => {
        refreshing = null
      })
      const refreshed = await refreshing
      if (refreshed) {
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
