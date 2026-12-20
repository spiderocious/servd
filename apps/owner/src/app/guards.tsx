import type { ReactNode } from 'react'
import { ENV, useAuth } from '@servd/api'
import { Center, Spinner } from '@servd/ui'

/**
 * Auth guard for the whole owner surface.
 *
 * While the boot-time session restore runs (`AuthProvider` calling `/auth/me` from a persisted
 * refresh token), show a full-height spinner. With no session once that settles, hand off to the
 * shared Servd account front door — a CROSS-APP redirect, because the owner app mounts no login
 * route of its own (login lives at `accounts.getservd.io`, built in sprint 011). Until then this is
 * the "guard-now, destination-later" fix: a lost or CORS-blocked session stops rendering the empty
 * logged-in shell (the prod bug this sprint exists to kill) and is sent somewhere deterministic.
 *
 * Must wrap ABOVE both owner route tiers — the full-bleed wizard screens are siblings of
 * `OwnerShell`, not children — so this renders inside `OwnerRouter` around the entire `<Routes>`.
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
