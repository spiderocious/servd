/**
 * Holds the access token in memory only (never persisted — reduces XSS blast radius) and the
 * refresh token in localStorage (survives a reload; reasonable as a refresh-only secret since it
 * can only mint a new access token, not act directly). A plain module-level store, not a React
 * context, so the api-client (a plain module, not a component) can read/write it directly; the auth
 * context (task: auth store) wraps this for components to consume reactively.
 */

const REFRESH_KEY = 'servd.refreshToken'

let accessToken: string | null = null
let listeners: Array<() => void> = []

// The admin console (aud:admin) is a SEPARATE auth realm: a single opaque session token with no
// refresh token (OTP re-login on expiry). It is held in its own in-memory slot so it never collides
// with the owner/staff access token, and apiClient picks it for `/admin/*` paths. Kept here (not in
// a separate store) so the single apiClient module can read whichever token a request needs.
let adminToken: string | null = null

export const tokenStore = {
  getAccessToken(): string | null {
    return accessToken
  },
  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_KEY)
  },
  setTokens(tokens: { accessToken: string; refreshToken: string; accessExpiresAt?: string; refreshExpiresAt?: string }) {
    accessToken = tokens.accessToken
    localStorage.setItem(REFRESH_KEY, tokens.refreshToken)
    listeners.forEach((l) => l())
  },
  setAccessToken(token: string) {
    accessToken = token
    listeners.forEach((l) => l())
  },
  clear() {
    accessToken = null
    localStorage.removeItem(REFRESH_KEY)
    listeners.forEach((l) => l())
  },

  // ── Admin realm (aud:admin): a single opaque token, no refresh. ──
  getAdminToken(): string | null {
    return adminToken
  },
  setAdminToken(token: string) {
    adminToken = token
    listeners.forEach((l) => l())
  },
  clearAdmin() {
    adminToken = null
    listeners.forEach((l) => l())
  },

  subscribe(listener: () => void) {
    listeners.push(listener)
    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  },
}
