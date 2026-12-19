import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'

const MenuScreen = lazy(() => import('../features/menu').then((m) => ({ default: m.MenuScreen })))
const QrLandingScreen = lazy(() =>
  import('../features/qr-landing').then((m) => ({ default: m.QrLandingScreen })),
)
const MockCheckoutScreen = lazy(() =>
  import('../features/mock-checkout').then((m) => ({ default: m.MockCheckoutScreen })),
)

function RouteFallback() {
  return (
    <Center style={{ minHeight: '100dvh' }}>
      <Spinner />
    </Center>
  )
}

/**
 * The guest app routes. The real entry point is the QR link `/t/:token` (QR_LANDING), which fires the
 * scan beacon and redirects to `/customer/menu/:tableToken` (the storefront). `/mock-checkout` is the
 * dev-only hosted-checkout stand-in. Mirrors the old frontend's customer route tree.
 */
export function GuestRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.CUSTOMER.MENU.absPath} element={<MenuScreen />} />
        <Route path={ROUTES.QR_LANDING.absPath} element={<QrLandingScreen />} />
        <Route path={ROUTES.MOCK_CHECKOUT.absPath} element={<MockCheckoutScreen />} />
        <Route path="*" element={<Navigate to={ROUTES.QR_LANDING.absPath.replace(':token', 'demo')} replace />} />
      </Routes>
    </Suspense>
  )
}
