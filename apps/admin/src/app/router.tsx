import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { AdminShell } from './shell/admin-shell'
import { RequireAuth, RequirePerm } from './guards'
import { ADMIN_PERM } from '../api/types'
import { NotFoundScreen } from './not-found-screen'

const LoginScreen = lazy(() => import('../features/auth').then((m) => ({ default: m.LoginScreen })))
const VerifyScreen = lazy(() => import('../features/auth').then((m) => ({ default: m.VerifyScreen })))
const DashboardScreen = lazy(() =>
  import('../features/dashboard').then((m) => ({ default: m.DashboardScreen })),
)
const BusinessesScreen = lazy(() =>
  import('../features/businesses').then((m) => ({ default: m.BusinessesScreen })),
)
const BusinessDetailScreen = lazy(() =>
  import('../features/businesses').then((m) => ({ default: m.BusinessDetailScreen })),
)
const MoneyScreen = lazy(() => import('../features/money').then((m) => ({ default: m.MoneyScreen })))
const CodesScreen = lazy(() => import('../features/codes').then((m) => ({ default: m.CodesScreen })))
const CodeDetailScreen = lazy(() =>
  import('../features/codes').then((m) => ({ default: m.CodeDetailScreen })),
)
const AuditScreen = lazy(() => import('../features/audit').then((m) => ({ default: m.AuditScreen })))
const OperatorsScreen = lazy(() =>
  import('../features/operators').then((m) => ({ default: m.OperatorsScreen })),
)
const RolesScreen = lazy(() =>
  import('../features/roles').then((m) => ({ default: m.RolesScreen })),
)
const SupportScreen = lazy(() => import('../features/support').then((m) => ({ default: m.SupportScreen })))
const ConfigScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.ConfigScreen })),
)
const ProvidersScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.ProvidersScreen })),
)

const R = ROUTES.ADMIN

function Loading() {
  return (
    <Center as="section" style={{ minHeight: 320 }}>
      <Spinner size="lg" />
    </Center>
  )
}

/** Wrap a screen in its permission guard. */
function Guarded({ perm, children }: { perm: string; children: React.ReactNode }) {
  return <RequirePerm perm={perm}>{children}</RequirePerm>
}

/**
 * The admin app router. Login + verify render OUTSIDE the shell (own chrome, no sidebar). Everything
 * else renders inside `AdminShell` behind `RequireAuth`; each screen is additionally wrapped in its
 * `RequirePerm` so a deep-link the operator lacks shows the no-access state.
 */
export function AdminRouter() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path={R.LOGIN.absPath} element={<LoginScreen />} />
        <Route path={R.VERIFY.absPath} element={<VerifyScreen />} />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminShell />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to={R.DASHBOARD.absPath} replace />} />
          <Route
            path={R.DASHBOARD.relativePath}
            element={<Guarded perm={ADMIN_PERM.DASHBOARDS}><DashboardScreen /></Guarded>}
          />
          <Route
            path={R.BUSINESSES.relativePath}
            element={<Guarded perm={ADMIN_PERM.BUSINESSES}><BusinessesScreen /></Guarded>}
          />
          <Route
            path={R.BUSINESS_DETAIL.relativePath}
            element={<Guarded perm={ADMIN_PERM.BUSINESSES}><BusinessDetailScreen /></Guarded>}
          />
          <Route
            path={R.MONEY.relativePath}
            element={<Guarded perm={ADMIN_PERM.MONEY}><MoneyScreen /></Guarded>}
          />
          <Route
            path={R.CODES.relativePath}
            element={<Guarded perm={ADMIN_PERM.DASHBOARDS}><CodesScreen /></Guarded>}
          />
          <Route
            path={R.CODE_DETAIL.relativePath}
            element={<Guarded perm={ADMIN_PERM.DASHBOARDS}><CodeDetailScreen /></Guarded>}
          />
          <Route
            path={R.AUDIT.relativePath}
            element={<Guarded perm={ADMIN_PERM.DASHBOARDS}><AuditScreen /></Guarded>}
          />
          <Route
            path={R.SUPPORT.relativePath}
            element={<Guarded perm={ADMIN_PERM.SUPPORT}><SupportScreen /></Guarded>}
          />
          <Route
            path={R.SUPPORT_TICKET.relativePath}
            element={<Guarded perm={ADMIN_PERM.SUPPORT}><SupportScreen /></Guarded>}
          />
          <Route
            path={R.OPERATORS.relativePath}
            element={<Guarded perm={ADMIN_PERM.USERS}><OperatorsScreen /></Guarded>}
          />
          <Route
            path={R.ROLES.relativePath}
            element={<Guarded perm={ADMIN_PERM.USERS}><RolesScreen /></Guarded>}
          />
          <Route
            path={R.SETTINGS_CONFIG.relativePath}
            element={<Guarded perm={ADMIN_PERM.CONFIG}><ConfigScreen /></Guarded>}
          />
          <Route
            path={R.SETTINGS_PROVIDERS.relativePath}
            element={<Guarded perm={ADMIN_PERM.PROVIDERS}><ProvidersScreen /></Guarded>}
          />
        </Route>
        <Route path="/" element={<Navigate to={R.DASHBOARD.absPath} replace />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </Suspense>
  )
}
