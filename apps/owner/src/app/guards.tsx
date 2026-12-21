import type { ReactNode } from 'react'
import { ENV, useAuth } from '@servd/api'
import { Center, Spinner } from '@servd/ui'

/**
 * Auth guard for the whole owner surface.
 *
 * While the boot-time session restore runs (`AuthProvider` calling `/auth/me` from a persisted
 * refresh token), show a full-height spinner. With no session once that settles, hand off to the
 * shared Servd account front door — a CROSS-APP redirect, because the owner app mounts no login
 * route of its own (login lives in the `accounts` app at `ENV.AUTH_BASE_URL`). The account app
 * authenticates, then redirects back to this app's `/auth/callback` with a one-time code that
 * `AuthCallbackScreen` exchanges for a session (sprint 013; the backend handoff was built in 011).
 *
 * Guards every owner route EXCEPT `/auth/callback` — the return leg must stay outside this guard,
 * since it is what creates the session. Mounted as a pathless layout route in `OwnerRouter`.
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
    const target = `${ENV.AUTH_BASE_URL}/login?target=owner&redirect_uri=${encodeURIComponent(
      `${window.location.origin}/auth/callback`,
    )}`
    // Cross-app navigation: react-router `<Navigate>` can't leave the SPA, so use a hard redirect.
    window.location.assign(target)
    // Render the spinner during the hand-off so the empty shell never flashes.
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  return <>{children}</>
}
