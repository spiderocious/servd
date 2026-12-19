import { AppProviders } from './app/providers'
import { WaiterRouter } from './app/router'

/**
 * The waiter app (waiter.getservd.io) root: the provider stack wrapping the router. Mock mode is
 * installed in `main.tsx` before render. Screens live under `src/features/**` and are mounted by
 * `WaiterRouter`.
 */
export function App() {
  return (
    <AppProviders>
      <WaiterRouter />
    </AppProviders>
  )
}
