import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { OwnerShell } from './shell/owner-shell'
import { RequireAuth } from './guards'
import { AuthCallbackScreen } from './auth-callback-screen'
import { NotFoundScreen } from './not-found-screen'

const MenuGroupScreen = lazy(() =>
  import('../features/menu-group').then((m) => ({ default: m.MenuGroupScreen })),
)
const MenuListScreen = lazy(() =>
  import('../features/menu-list').then((m) => ({ default: m.MenuListScreen })),
)
const MenuAddScreen = lazy(() =>
  import('../features/menu-add').then((m) => ({ default: m.MenuAddScreen })),
)
const MenuAddManualScreen = lazy(() =>
  import('../features/menu-add-manual').then((m) => ({ default: m.MenuAddManualScreen })),
)
const PhoneSnapScreen = lazy(() =>
  import('../features/menu-ai-snap').then((m) => ({ default: m.PhoneSnapScreen })),
)
const AiSnapPhotosScreen = lazy(() =>
  import('../features/menu-ai-snap').then((m) => ({ default: m.AiSnapPhotosScreen })),
)
const AiSnapProcessingScreen = lazy(() =>
  import('../features/menu-ai-snap').then((m) => ({ default: m.AiSnapProcessingScreen })),
)
const AiSnapReviewScreen = lazy(() =>
  import('../features/menu-ai-snap').then((m) => ({ default: m.AiSnapReviewScreen })),
)
const DashboardScreen = lazy(() =>
  import('../features/dashboard').then((m) => ({ default: m.DashboardScreen })),
)
const MoreScreen = lazy(() =>
  import('../features/more').then((m) => ({ default: m.MoreScreen })),
)
const TablesScreen = lazy(() =>
  import('../features/tables').then((m) => ({ default: m.TablesScreen })),
)
const CustomersScreen = lazy(() =>
  import('../features/customers').then((m) => ({ default: m.CustomersScreen })),
)
const CustomerDetailScreen = lazy(() =>
  import('../features/customers').then((m) => ({ default: m.CustomerDetailScreen })),
)
const OrdersScreen = lazy(() =>
  import('../features/orders').then((m) => ({ default: m.OrdersScreen })),
)
const ReportsSummaryScreen = lazy(() =>
  import('../features/reports').then((m) => ({ default: m.ReportsSummaryScreen })),
)
const ReportsSalesScreen = lazy(() =>
  import('../features/reports').then((m) => ({ default: m.ReportsSalesScreen })),
)
const ReportsOrdersScreen = lazy(() =>
  import('../features/reports').then((m) => ({ default: m.ReportsOrdersScreen })),
)
const ReportsPaymentsScreen = lazy(() =>
  import('../features/reports').then((m) => ({ default: m.ReportsPaymentsScreen })),
)
const ReportsWaiterCallsScreen = lazy(() =>
  import('../features/reports').then((m) => ({ default: m.ReportsWaiterCallsScreen })),
)
const FinanceSalesScreen = lazy(() =>
  import('../features/finance').then((m) => ({ default: m.FinanceSalesScreen })),
)
const PayoutRequestsScreen = lazy(() =>
  import('../features/finance').then((m) => ({ default: m.PayoutRequestsScreen })),
)
const PayoutAccountsScreen = lazy(() =>
  import('../features/finance').then((m) => ({ default: m.PayoutAccountsScreen })),
)
const SettingsProfileScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsProfileScreen })),
)
const SettingsProfileDetailScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsProfileDetailScreen })),
)
const SettingsPreferencesScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsPreferencesScreen })),
)
const SettingsTaxesScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsTaxesScreen })),
)
const SettingsBillingScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsBillingScreen })),
)
const SettingsStaffScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsStaffScreen })),
)
const SettingsRolesScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsRolesScreen })),
)
const SettingsSecurityScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsSecurityScreen })),
)
const SettingsPayoutsScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsPayoutsScreen })),
)
const SettingsAuditScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.SettingsAuditScreen })),
)
const RoleDetailScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.RoleDetailScreen })),
)
const RoleEditorScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.RoleEditorScreen })),
)
const InviteScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.InviteScreen })),
)
const PlanScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.PlanScreen })),
)

const R = ROUTES.OWNER

function Loading() {
  return (
    <Center as="section" style={{ minHeight: 320 }}>
      <Spinner size="lg" />
    </Center>
  )
}

/**
 * The owner app router. Every route renders inside `OwnerShell` (sidebar + top bar) via a layout
 * route; the shell's `<Outlet/>` hosts the active screen. Ported screens are lazy-loaded; the rest
 * are placeholders so navigation works end-to-end while the port proceeds screen by screen.
 *
 * `/auth/callback` (the cross-app login handoff return leg) is the one route OUTSIDE `RequireAuth`:
 * it is what CREATES the session, so it must not sit behind the guard that would bounce it to login.
 * Every other route is wrapped by `RequireAuth` — above BOTH remaining tiers (the full-bleed wizard
 * screens are siblings of `OwnerShell`, not children) — so no authenticated owner surface renders
 * without a session.
 */
export function OwnerRouter() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Handoff return leg — exchanges the one-time code for a session. OUTSIDE the guard. */}
        <Route path={ROUTES.AUTH_CALLBACK.absPath} element={<AuthCallbackScreen />} />
        {/* AI-Snap phone handoff: public, token-scoped (no login) — OUTSIDE the guard. */}
        <Route path={ROUTES.SNAP_PHONE.absPath} element={<PhoneSnapScreen />} />
        {/* Pathless layout route: guards everything below without consuming a URL segment, so the
            child routes keep their absolute paths. */}
        <Route
          element={
            <RequireAuth>
              <Outlet />
            </RequireAuth>
          }
        >
          {/* Full-bleed wizard steps render OUTSIDE the shell (own chrome, no sidebar). */}
          <Route path={R.MENU_ADD_MANUAL.absPath} element={<MenuAddManualScreen />} />
          <Route path={R.MENU_AI_SNAP_PHOTOS.absPath} element={<AiSnapPhotosScreen />} />
          <Route path={R.MENU_AI_SNAP_PROCESSING.absPath} element={<AiSnapProcessingScreen />} />
          <Route path={R.MENU_AI_SNAP_REVIEW.absPath} element={<AiSnapReviewScreen />} />
          <Route path={R.MENU_AI_SNAP.absPath} element={<AiSnapPhotosScreen />} />
          <Route path={R.MENU_ADD.absPath} element={<MenuAddScreen />} />
          <Route path="/owner" element={<OwnerShell />}>
            <Route index element={<Navigate to={R.DASHBOARD.absPath} replace />} />
            <Route path={R.DASHBOARD.relativePath} element={<DashboardScreen />} />
            <Route path={R.ORDERS.relativePath} element={<OrdersScreen />} />
            <Route path={R.MENU.relativePath} element={<MenuListScreen />} />
            <Route path={R.MENU_GROUP.relativePath} element={<MenuGroupScreen />} />
            <Route path={R.MENU_GROUP_CATEGORIES.relativePath} element={<MenuGroupScreen />} />
            <Route path={R.MENU_GROUP_ADDONS.relativePath} element={<MenuGroupScreen />} />
            <Route path={R.TABLES.relativePath} element={<TablesScreen />} />
            <Route path={R.CUSTOMERS.relativePath} element={<CustomersScreen />} />
            <Route path={R.CUSTOMER_DETAIL.relativePath} element={<CustomerDetailScreen />} />
            <Route path={R.MORE.relativePath} element={<MoreScreen />} />
            <Route path={R.PAYOUTS.relativePath} element={<FinanceSalesScreen />} />
            <Route path={R.PAYOUT_REQUESTS.relativePath} element={<PayoutRequestsScreen />} />
            <Route path={R.PAYOUT_DETAIL.relativePath} element={<PayoutRequestsScreen />} />
            <Route path={R.PAYOUT_ACCOUNTS.relativePath} element={<PayoutAccountsScreen />} />
            <Route path={R.REPORTS.relativePath} element={<ReportsSummaryScreen />} />
            <Route path={R.REPORTS_SALES.relativePath} element={<ReportsSalesScreen />} />
            <Route path={R.REPORTS_ORDERS.relativePath} element={<ReportsOrdersScreen />} />
            <Route path={R.REPORTS_PAYMENTS.relativePath} element={<ReportsPaymentsScreen />} />
            <Route path={R.REPORTS_WAITER_CALLS.relativePath} element={<ReportsWaiterCallsScreen />} />
            {/* Standalone settings sub-flows first (more specific than the :roleId detail). */}
            <Route path={R.SETTINGS_STAFF_INVITE.relativePath} element={<InviteScreen />} />
            <Route path={R.SETTINGS_BILLING_PLAN.relativePath} element={<PlanScreen />} />
            <Route path={R.SETTINGS_ROLE_NEW.relativePath} element={<RoleEditorScreen />} />
            <Route path={R.SETTINGS_ROLE_EDIT.relativePath} element={<RoleEditorScreen />} />
            <Route path={R.SETTINGS_ROLE.relativePath} element={<RoleDetailScreen />} />
            <Route path={R.SETTINGS_PREFERENCES.relativePath} element={<SettingsPreferencesScreen />} />
            <Route path={R.SETTINGS_TAXES.relativePath} element={<SettingsTaxesScreen />} />
            <Route path={R.SETTINGS_PAYOUTS.relativePath} element={<SettingsPayoutsScreen />} />
            <Route path={R.SETTINGS_BILLING.relativePath} element={<SettingsBillingScreen />} />
            <Route path={R.SETTINGS_STAFF.relativePath} element={<SettingsStaffScreen />} />
            <Route path={R.SETTINGS_ROLES.relativePath} element={<SettingsRolesScreen />} />
            <Route path={R.SETTINGS_SECURITY.relativePath} element={<SettingsSecurityScreen />} />
            <Route path={R.SETTINGS_AUDIT.relativePath} element={<SettingsAuditScreen />} />
            <Route path={R.SETTINGS_PROFILE.relativePath} element={<SettingsProfileDetailScreen />} />
            <Route path={R.SETTINGS.relativePath} element={<SettingsProfileScreen />} />
          </Route>
          <Route path="/" element={<Navigate to={R.DASHBOARD.absPath} replace />} />
          <Route path="*" element={<NotFoundScreen />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
