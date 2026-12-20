import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { Center, Spinner } from '@servd/ui'

/**
 * Auth guard for the waiter surface.
 *
 * While the boot-time session restore runs (`AuthProvider` calling `/auth/me`), show a full-height
 * spinner. With no session once that settles, bounce to the waiter's own PIN login — an in-SPA
 * redirect (`<Navigate>`), because unlike owner the waiter app mounts its own `/waiter/login` route.
 *
 * Wrap only the authenticated routes; the login route stays OUTSIDE this guard so it can't redirect
 * to itself. A lost or CORS-blocked session stops rendering the empty logged-in shell and lands on
 * the lock screen instead.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  if (!user) {
    return <Navigate to={ROUTES.WAITER.LOGIN.absPath} replace />
  }

  return <>{children}</>
}
