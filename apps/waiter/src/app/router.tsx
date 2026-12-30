import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { RequireAuth } from './guards'
import { AuthCallbackScreen } from './auth-callback-screen'
import { NotFoundScreen } from './not-found-screen'

const WaiterCallsScreen = lazy(() =>
  import('../features/waiter-calls').then((m) => ({ default: m.WaiterCallsScreen })),
)
const WaiterOrdersScreen = lazy(() =>
  import('../features/waiter-orders').then((m) => ({ default: m.WaiterOrdersScreen })),
)
const WaiterTablesScreen = lazy(() =>
  import('../features/waiter-tables').then((m) => ({ default: m.WaiterTablesScreen })),
)
const WaiterMeScreen = lazy(() =>
  import('../features/waiter-me').then((m) => ({ default: m.WaiterMeScreen })),
)
const WaiterLoginScreen = lazy(() =>
  import('../features/waiter-login').then((m) => ({ default: m.WaiterLoginScreen })),
)

function RouteFallback() {
  return (
    <Center style={{ minHeight: '100dvh' }}>
      <Spinner />
    </Center>
  )
}

/**
 * The waiter app routes. Staff land on Calls (`/waiter/calls`). `/waiter/tables/:tableId` reuses the
 * Tables screen (opens the table detail). Login (PIN lock) renders OUTSIDE the shell. Mirrors the old
 * frontend's `/waiter/*` route tree.
 *
 * Every authenticated route is wrapped in `RequireAuth`; the login route stays outside it so a
 * logged-out session lands on the PIN lock instead of an empty shell (and can't redirect to itself).
 */
export function WaiterRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Cross-app login handoff return leg — exchanges the one-time code for a session. OUTSIDE the
            guard (it CREATES the session). Distinct from the PIN lock, which re-locks a LIVE session. */}
        <Route path={ROUTES.AUTH_CALLBACK.absPath} element={<AuthCallbackScreen />} />
        {/* Login (PIN lock) stays OUTSIDE the guard so it can't redirect to itself. */}
        <Route path={ROUTES.WAITER.LOGIN.absPath} element={<WaiterLoginScreen />} />
        <Route
          path={ROUTES.WAITER.CALLS.absPath}
          element={
            <RequireAuth>
              <WaiterCallsScreen />
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.WAITER.ORDERS.absPath}
          element={
            <RequireAuth>
              <WaiterOrdersScreen />
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.WAITER.TABLES.absPath}
          element={
            <RequireAuth>
              <WaiterTablesScreen />
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.WAITER.TABLE_DETAIL.absPath}
          element={
            <RequireAuth>
              <WaiterTablesScreen />
            </RequireAuth>
          }
        />
        <Route
          path={ROUTES.WAITER.ME.absPath}
          element={
            <RequireAuth>
              <WaiterMeScreen />
            </RequireAuth>
          }
        />
        <Route path="/" element={<Navigate to={ROUTES.WAITER.CALLS.absPath} replace />} />
        <Route path={ROUTES.WAITER.ROOT.absPath} element={<Navigate to={ROUTES.WAITER.CALLS.absPath} replace />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </Suspense>
  )
}
