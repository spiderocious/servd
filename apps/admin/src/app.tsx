import { ErrorBoundary } from '@servd/ui'
import { AppProviders } from './app/providers'
import { ContactSupportHost, openContactSupport } from './app/contact-support'
import { AdminRouter } from './app/router'

/**
 * The admin app (admin.getservd.io) root: the provider stack wrapping the router. Mock mode is
 * installed in `main.tsx` before render (so the first query already sees the fixtures). Screens live
 * under `src/features/**` and are mounted by `AdminRouter` inside `AdminShell` (behind the auth +
 * permission guards).
 */
export function App() {
  return (
    <>
      <ErrorBoundary onContactSupport={() => openContactSupport('Error SV-500')}>
        <AppProviders>
          <AdminRouter />
        </AppProviders>
      </ErrorBoundary>
      <ContactSupportHost />
    </>
  )
}
