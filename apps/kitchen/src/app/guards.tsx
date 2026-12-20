import type { ReactNode } from 'react'
import { ENV, useAuth } from '@servd/api'
import { Center, Spinner } from '@servd/ui'

/**
 * Auth guard for the whole kitchen surface.
 *
 * While the boot-time session restore runs (`AuthProvider` calling `/auth/me`), show a full-height
 * spinner. With no session once that settles, hand off to the shared Servd account front door — a
 * CROSS-APP redirect, because the kitchen app mounts no login route of its own.
 *
 * Kitchen's real sign-in is a staff PIN kiosk, not the cross-domain email login — but that PIN lock
 * is sprint-011 work. For this resilient pass the cross-app redirect is the "guard-now,
 * PIN-lock-later" fallback: a kiosk with no/expired token can't sit on a false "logged-in" screen.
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
    // sprint-011: replace with an in-app /kitchen/login PIN lock (kiosk sign-in, not email login).
    const target = `${ENV.AUTH_BASE_URL}/login?target=kitchen&redirect_uri=${encodeURIComponent(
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
