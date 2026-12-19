import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ApiError } from '@servd/core'
import { apiClient, decodeAudience, tokenStore } from '@servd/api'
import { EP_ADMIN } from '../api/endpoints'
import type { AdminView } from '../api/types'

/**
 * The admin console's auth store. A SEPARATE realm from owner/staff (aud:admin): one opaque session
 * token with no refresh token. The token lives in `tokenStore`'s admin slot so `apiClient` sends it
 * on `/admin/*`; we also persist it to localStorage so a reload keeps the operator signed in until
 * the token expires (a 401 then bounces to the login screen — admin has no refresh).
 *
 * `admin.perms` drives every nav/route guard; this mirrors the owner `AuthProvider` pattern but with
 * the admin shapes and a single-token lifecycle.
 */

const ADMIN_TOKEN_KEY = 'servd.adminToken'

interface AdminAuthValue {
  admin: AdminView | null
  perms: string[]
  /** True while the boot-time session restore (GET /admin/me) is in flight. */
  loading: boolean
  /** True once a token + resolved operator are present. */
  authenticated: boolean
  signIn(token: string, admin: AdminView): void
  signOut(): void
  /** Whether the current operator holds a permission (gates nav + actions). */
  can(perm: string): boolean
}

const AdminAuthContext = createContext<AdminAuthValue>({
  admin: null,
  perms: [],
  loading: true,
  authenticated: false,
  signIn: () => {},
  signOut: () => {},
  can: () => false,
})

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminView | null>(null)
  const [loading, setLoading] = useState(true)

  const signIn = useCallback((token: string, nextAdmin: AdminView) => {
    tokenStore.setAdminToken(token)
    localStorage.setItem(ADMIN_TOKEN_KEY, token)
    setAdmin(nextAdmin)
  }, [])

  const signOut = useCallback(() => {
    tokenStore.clearAdmin()
    localStorage.removeItem(ADMIN_TOKEN_KEY)
    setAdmin(null)
  }, [])

  // Session restore: a persisted admin token survived a reload. Put it back in the store and fetch
  // /admin/me to re-hydrate the operator (and validate the token — a 401 clears it).
  useEffect(() => {
    const stored = localStorage.getItem(ADMIN_TOKEN_KEY)
    if (!stored) {
      setLoading(false)
      return
    }
    // Guard against a stray non-admin token (e.g. a stale key): only restore an aud:admin token.
    if (decodeAudience(stored) !== 'admin') {
      localStorage.removeItem(ADMIN_TOKEN_KEY)
      setLoading(false)
      return
    }
    tokenStore.setAdminToken(stored)
    apiClient
      .get<AdminView>(EP_ADMIN.ME)
      .then((me) => setAdmin(me))
      .catch(() => {
        tokenStore.clearAdmin()
        localStorage.removeItem(ADMIN_TOKEN_KEY)
      })
      .finally(() => setLoading(false))
  }, [])

  // A 401 inside apiClient calls tokenStore.clearAdmin() directly; mirror that into component state so
  // a stale operator doesn't linger (parallels the owner AuthProvider's store subscription).
  useEffect(() => {
    return tokenStore.subscribe(() => {
      if (!tokenStore.getAdminToken()) {
        localStorage.removeItem(ADMIN_TOKEN_KEY)
        setAdmin((prev) => (prev ? null : prev))
      }
    })
  }, [])

  const perms = admin?.perms ?? []
  const value: AdminAuthValue = {
    admin,
    perms,
    loading,
    authenticated: admin !== null,
    signIn,
    signOut,
    can: (perm: string) => perms.includes(perm),
  }

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  return useContext(AdminAuthContext)
}

/** Convenience: is this error an auth failure (so a screen can show a sign-in prompt)? */
export function isAuthError(err: unknown): boolean {
  return err instanceof ApiError && err.isUnauthorized()
}
