import { ErrorBoundary } from '@servd/ui'
import { AppProviders } from './app/providers'
import { ContactSupportHost, openContactSupport } from './app/contact-support'
import { AccountsRouter } from './app/router'

/**
 * The accounts app (accounts.getservd.io) root: the shared Servd sign-in / sign-up front door.
 * Owner, kitchen and waiter redirect here when they have no session; it authenticates the user and
 * hands a one-time code back to the originating app's `/auth/callback`. The provider stack wraps the
 * router; no mock session is ever seeded (see `main.tsx`).
 */
export function App() {
  return (
    <>
      <ErrorBoundary onContactSupport={() => openContactSupport('Error SV-500')}>
        <AppProviders>
          <AccountsRouter />
        </AppProviders>
      </ErrorBoundary>
      <ContactSupportHost />
    </>
  )
}
