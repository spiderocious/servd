import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { RequireAuth } from './guards'
import { AuthCallbackScreen } from './auth-callback-screen'
import { NotFoundScreen } from './not-found-screen'

const KitchenBoardScreen = lazy(() =>
  import('../features/kitchen-board').then((m) => ({ default: m.KitchenBoardScreen })),
)
const KitchenOrdersScreen = lazy(() =>
  import('../features/kitchen-orders').then((m) => ({ default: m.KitchenOrdersScreen })),
)
const KitchenMenuScreen = lazy(() =>
  import('../features/kitchen-menu').then((m) => ({ default: m.KitchenMenuScreen })),
)
const KitchenDashboardScreen = lazy(() =>
  import('../features/kitchen-dashboard').then((m) => ({ default: m.KitchenDashboardScreen })),
)

function RouteFallback() {
  return (
    <Center style={{ minHeight: '100dvh' }}>
      <Spinner />
    </Center>
  )
}

/**
 * The kitchen app routes. Staff land on the Orders board (`/kitchen/display`); `/kitchen/orders` is
 * the tabbed ticket-list variant. The tab shell lives inside each screen (so the active tab is known
 * at the screen level), mirroring the old frontend's per-screen `KitchenShell`.
 *
 * `/auth/callback` (the cross-app login handoff return leg) is the one route OUTSIDE `RequireAuth` —
 * it is what CREATES the session, so it must not sit behind the guard. Everything else is guarded via
 * a pathless layout route (which consumes no URL segment, so child routes keep their absolute paths).
 */
export function KitchenRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.AUTH_CALLBACK.absPath} element={<AuthCallbackScreen />} />
        <Route
          element={
            <RequireAuth>
              <Outlet />
            </RequireAuth>
          }
        >
          <Route path={ROUTES.KITCHEN.DISPLAY.absPath} element={<KitchenBoardScreen />} />
          <Route path={ROUTES.KITCHEN.ORDERS.absPath} element={<KitchenOrdersScreen />} />
          <Route path={ROUTES.KITCHEN.MENU.absPath} element={<KitchenMenuScreen />} />
          <Route path={ROUTES.KITCHEN.DASHBOARD.absPath} element={<KitchenDashboardScreen />} />
          <Route path="/" element={<Navigate to={ROUTES.KITCHEN.DISPLAY.absPath} replace />} />
          <Route path={ROUTES.KITCHEN.ROOT.absPath} element={<Navigate to={ROUTES.KITCHEN.DISPLAY.absPath} replace />} />
          <Route path="*" element={<NotFoundScreen />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
