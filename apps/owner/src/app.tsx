import { ErrorBoundary } from '@servd/ui'
import { AppProviders } from './app/providers'
import { ContactSupportHost, openContactSupport } from './app/contact-support'
import { OwnerRouter } from './app/router'

/**
 * The owner app (app.getservd.io) root: the provider stack wrapping the router. Mock mode is
 * installed in `main.tsx` before render (so the first query already sees the fixtures). Screens live
 * under `src/features/**` and are mounted by `OwnerRouter` inside `OwnerShell`.
 */
export function App() {
  return (
    <>
      <ErrorBoundary onContactSupport={() => openContactSupport('Error SV-500')}>
        <AppProviders>
          <OwnerRouter />
        </AppProviders>
      </ErrorBoundary>
      <ContactSupportHost />
    </>
  )
}
