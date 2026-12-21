import { ErrorBoundary } from '@servd/ui'
import { AppProviders } from './app/providers'
import { KitchenRouter } from './app/router'

/**
 * The kitchen app (kitchen.getservd.io) root: the provider stack wrapping the router. Mock mode is
 * installed in `main.tsx` before render. Screens live under `src/features/**` and are mounted by
 * `KitchenRouter`.
 */
export function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <KitchenRouter />
      </AppProviders>
    </ErrorBoundary>
  )
}
