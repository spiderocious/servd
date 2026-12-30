import { ErrorBoundary } from '@servd/ui'
import { AppProviders } from './app/providers'
import { ContactSupportHost, openContactSupport } from './app/contact-support'
import { GuestRouter } from './app/router'

/**
 * The guest app (buy.getservd.io) root: the provider stack wrapping the router. The guest is
 * unauthenticated — the table token in the URL is the only credential. Screens live under
 * `src/features/**` and are mounted by `GuestRouter`.
 */
export function App() {
  return (
    <>
      <ErrorBoundary onContactSupport={() => openContactSupport('Error SV-500')}>
        <AppProviders>
          <GuestRouter />
        </AppProviders>
      </ErrorBoundary>
      <ContactSupportHost />
    </>
  )
}
