import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthAudience, AuthTokens, AuthUser } from '@servd/core'
import { apiClient } from '../services/api-client'
import { tokenStore } from '../services/token-store'
import { EP } from '../constants/endpoints'
import { decodeAudience } from '../auth/decode-audience'
import { getShared } from '../services/global-singleton'

interface AuthContextValue {
  user: AuthUser | null
  audience: AuthAudience | null
  /** True while the initial /auth/me (session restore from a persisted refresh token) is in flight. */
  loading: boolean
  login(tokens: AuthTokens, user: AuthUser): void
  logout(): void
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  audience: null,
  loading: true,
  login: () => {},
  logout: () => {},
})

// Single-flight session restore. StrictMode does mount → UNMOUNT → remount in development, and the
// remount is a genuinely fresh component instance — so a `useRef` latch does NOT survive it and the
// restore would run twice. The second run fires a second /auth/me → refresh, and because the backend
// rotates (and invalidates) the refresh token on each use, that second refresh uses an already-
// consumed token → 401 → the session is wrongly cleared on every reload. A single shared promise,
// used by every AuthProvider mount in this page load, fixes it: the first mount kicks off exactly one
// /auth/me (with apiClient's own single-flight refresh underneath), and every later mount awaits the
// SAME promise instead of launching its own. Reset on login/logout so a fresh session re-restores.
//
// CRITICAL: the promise lives on the process-global bucket, NOT module scope. @servd/api can evaluate
// twice under Vite + StrictMode's remount (see global-singleton.ts); a module-level `let` would be
// duplicated, so the second module instance's restore would run again with its own empty promise.
// Anchoring on globalThis means both instances share ONE restore.
interface RestoreState {
  promise: Promise<AuthUser | null> | null
}
function restoreState(): RestoreState {
  const shared = getShared() as { restore?: RestoreState }
  if (!shared.restore) shared.restore = { promise: null }
  return shared.restore
}

function restoreSession(): Promise<AuthUser | null> {
  const state = restoreState()
  if (state.promise) return state.promise
  state.promise = (async () => {
    if (!tokenStore.getRefreshToken()) return null
    try {
      return await apiClient.get<AuthUser>(EP.AUTH_ME)
    } catch {
      tokenStore.clear()
      return null
    }
  })()
  return state.promise
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [audience, setAudience] = useState<AuthAudience | null>(null)
  const [loading, setLoading] = useState(true)

  const login = useCallback((tokens: AuthTokens, nextUser: AuthUser) => {
    tokenStore.setTokens(tokens)
    // A new session supersedes any prior restore — let a future mount restore afresh.
    restoreState().promise = null
    setUser(nextUser)
    setAudience(decodeAudience(tokens.accessToken))
  }, [])

  const logout = useCallback(() => {
    apiClient.post(EP.AUTH_LOGOUT, {}).catch(() => {
      // Best-effort — the session is cleared client-side regardless of whether the server call lands.
    })
    tokenStore.clear()
    restoreState().promise = null
    setUser(null)
    setAudience(null)
  }, [])

  useEffect(() => {
    // Session restore via the module-scoped single-flight (survives StrictMode's remount; see above).
    // A refresh token survived a reload but there's no access token in memory yet, so make a
    // deliberate /auth/me — apiClient's 401 handling refreshes underneath.
    let active = true
    // restoreSession never rejects (it catches + clears internally) and resolves to the user or null.
    restoreSession().then((me) => {
      if (!active) return
      const token = tokenStore.getAccessToken()
      setUser(me)
      setAudience(token ? decodeAudience(token) : null)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  // Any 401-triggered refresh failure inside api-client calls tokenStore.clear() directly; mirror
  // that into component state via the store's subscribe hook so a stale `user` doesn't linger.
  useEffect(() => {
    return tokenStore.subscribe(() => {
      if (!tokenStore.getAccessToken()) {
        setUser((prev) => (prev ? null : prev))
        setAudience((prev) => (prev ? null : prev))
      }
    })
  }, [])

  return (
    <AuthContext.Provider value={{ user, audience, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
