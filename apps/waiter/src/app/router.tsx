import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'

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
 */
export function WaiterRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.WAITER.CALLS.absPath} element={<WaiterCallsScreen />} />
        <Route path={ROUTES.WAITER.ORDERS.absPath} element={<WaiterOrdersScreen />} />
        <Route path={ROUTES.WAITER.TABLES.absPath} element={<WaiterTablesScreen />} />
        <Route path={ROUTES.WAITER.TABLE_DETAIL.absPath} element={<WaiterTablesScreen />} />
        <Route path={ROUTES.WAITER.ME.absPath} element={<WaiterMeScreen />} />
        <Route path={ROUTES.WAITER.LOGIN.absPath} element={<WaiterLoginScreen />} />
        <Route path="*" element={<Navigate to={ROUTES.WAITER.CALLS.absPath} replace />} />
      </Routes>
    </Suspense>
  )
}
