import { createContext, useCallback, useContext, useEffect } from 'react'
import type { ReactNode } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { AuthAudience, AuthTokens, AuthUser } from '@servd/core'
import { apiClient } from '../services/api-client'
import { tokenStore } from '../services/token-store'
import { EP } from '../constants/endpoints'
import { decodeAudience } from '../auth/decode-audience'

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

/** The single react-query key for the restored session. */
const AUTH_ME_KEY = ['auth', 'me'] as const

/**
 * Session restore, owned by react-query.
 *
 * WHY react-query and not a hand-rolled useEffect: the restore is the ONE auth call that fires on
 * every page load, and React StrictMode double-invokes effects in development (mount → unmount →
 * remount). A raw `useEffect` therefore fired /auth/me TWICE in the same tick; because the backend
 * rotates and invalidates the refresh token on each use, the second restore's underlying refresh ran
 * with an already-consumed token → 401 → the session was wrongly cleared on every reload. Every
 * prior guard (useRef latch, module singleton, globalThis singleton) fought the symptom; they all
 * lost to a same-tick race because two callers read "nothing in flight yet" before either wrote the
 * marker. react-query is the right tool: it DEDUPES concurrent fetches of the same key natively, so a
 * StrictMode double-mount yields exactly ONE /auth/me. The whole data layer already uses react-query
 * (AuthProvider is mounted inside QueryProvider for exactly this), so this is also the idiomatic fix.
 *
 * `queryFn` never throws: no refresh token → not logged in (null); a failed /auth/me clears the dead
 * session and resolves null. So the query only ever holds `AuthUser | null`, never an error state.
 */
async function restoreSession(): Promise<AuthUser | null> {
  if (!tokenStore.getRefreshToken()) return null
  try {
    return await apiClient.get<AuthUser>(EP.AUTH_ME)
  } catch {
    tokenStore.clear()
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()

  // One deduped restore per load. `enabled` keeps us from hitting /auth/me when there's no persisted
  // session at all. `staleTime: Infinity` + `retry: false` mean the restored session is resolved once
  // and never refetched or retried on its own (a 401 is handled by api-client's refresh, not here).
  const { data: user = null, isPending } = useQuery({
    queryKey: AUTH_ME_KEY,
    queryFn: restoreSession,
    enabled: !!tokenStore.getRefreshToken(),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })

  // With no refresh token the query is disabled and never resolves, so it would report "pending"
  // forever — treat a disabled query as "done, no session" so the app renders its logged-out state.
  const loading = isPending && !!tokenStore.getRefreshToken()

  const accessToken = tokenStore.getAccessToken()
  const audience: AuthAudience | null = user && accessToken ? decodeAudience(accessToken) : null

  const login = useCallback(
    (tokens: AuthTokens, nextUser: AuthUser) => {
      tokenStore.setTokens(tokens)
      // Seed the cache so the whole app sees the session immediately, no refetch.
      queryClient.setQueryData(AUTH_ME_KEY, nextUser)
    },
    [queryClient],
  )

  const logout = useCallback(() => {
    apiClient.post(EP.AUTH_LOGOUT, {}).catch(() => {
      // Best-effort — the session is cleared client-side regardless of whether the server call lands.
    })
    tokenStore.clear()
    // Drop the cached session so `user` falls back to null everywhere.
    queryClient.setQueryData(AUTH_ME_KEY, null)
  }, [queryClient])

  // Any 401-triggered refresh failure inside api-client calls tokenStore.clear() directly (it has no
  // React context). Mirror that into the cache so a stale `user` doesn't linger after the session dies.
  useEffect(() => {
    return tokenStore.subscribe(() => {
      if (!tokenStore.getAccessToken() && !tokenStore.getRefreshToken()) {
        queryClient.setQueryData(AUTH_ME_KEY, null)
      }
    })
  }, [queryClient])

  return (
    <AuthContext.Provider value={{ user, audience, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
