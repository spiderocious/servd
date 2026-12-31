import type { ReactNode } from 'react'
import { ENV, useAuth } from '@servd/api'
import { useCan } from '@servd/cosmos'
import { Button, Center, EmptyState, Spinner } from '@servd/ui'

/**
 * Auth guard for the waiter surface.
 *
 * While the boot-time session restore runs (`AuthProvider` calling `/auth/me`), show a full-height
 * spinner. With NO session once that settles, hand off to the shared Servd accounts app — a CROSS-APP
 * redirect, exactly like owner/kitchen (login lives at `accounts.getservd.io`, sprint 011).
 *
 * This is the W-01 fix: the waiter app used to bounce a no-session user to its own PIN lock
 * (`/waiter/login`), but that screen can only RE-LOCK a live session (`/auth/pin/verify` needs an
 * existing principal) — so a cold/fresh device could never sign in. The PIN lock is now reached only
 * as a re-lock of a live session; a genuine no-session goes to the accounts front door, where the
 * real first-login (OTP → `aud=staff` tokens) happens. See qa-coordination/waiter-first-login-spec.md.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth()
  const canOpen = useCan('app.waiter.open')

  if (loading) {
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  if (!user) {
    const target = `${ENV.AUTH_BASE_URL}/login?target=waiter&redirect_uri=${encodeURIComponent(
      `${window.location.origin}/auth/callback`,
    )}`
    // Cross-app navigation: react-router can't leave the SPA, so hard-redirect. Render the spinner
    // during the hand-off so the empty shell never flashes.
    window.location.assign(target)
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  // Cosmos: the seat. Only people who hold `app.waiter.open` open the waiter app.
  if (!canOpen) {
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <EmptyState
          title="You don’t have access to the waiter app"
          message="Your role can’t open the floor screens. Ask the restaurant owner or manager to give your role waiter access, or sign in with a different account."
          action={<Button variant="secondary" onClick={() => logout()}>Sign out</Button>}
        />
      </Center>
    )
  }

  return <>{children}</>
}
