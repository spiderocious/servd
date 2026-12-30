import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { NotFoundScreen } from './not-found-screen'

const EntryScreen = lazy(() => import('../features/entry').then((m) => ({ default: m.EntryScreen })))
const MenuScreen = lazy(() => import('../features/menu').then((m) => ({ default: m.MenuScreen })))
const PreviewScreen = lazy(() => import('../features/menu').then((m) => ({ default: m.PreviewScreen })))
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
 * The guest app routes. Flat + short by design so a table QR encodes the shortest possible URL:
 *   /                 → EntryScreen   (code field + Scan QR — the front door with no code)
 *   /demo             → MenuScreen demo (UI-only storefront on local fixture data, any build)
 *   /app/mock-checkout → the dev hosted-checkout stand-in (internal routes live under /app/*)
 *   /preview/:token   → PreviewScreen (owner's read-only preview of one/all menus; no ordering)
 *   /:code            → MenuScreen    (the storefront; the QR lands here via the marketing redirect)
 * The `/:code` route is LAST so the fixed paths above are matched first; an unknown nested path falls
 * through to the entry screen (never a fake "demo" table, which only ever rendered a not-found error).
 */
export function GuestRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.CUSTOMER.LANDING.absPath} element={<EntryScreen />} />
        <Route path={ROUTES.CUSTOMER.DEMO.absPath} element={<MenuScreen demo />} />
        <Route path={ROUTES.MOCK_CHECKOUT.absPath} element={<MockCheckoutScreen />} />
        <Route path={ROUTES.CUSTOMER.PREVIEW.absPath} element={<PreviewScreen />} />
        <Route path={ROUTES.CUSTOMER.MENU.absPath} element={<MenuScreen />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </Suspense>
  )
}
