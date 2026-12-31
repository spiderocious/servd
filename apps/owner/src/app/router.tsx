import { lazy, Suspense } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { OwnerShell } from './shell/owner-shell'
import { RequireAuth } from './guards'
import { HomeRedirect } from './access/home-redirect'
import { RequirePermission } from './access/require-permission'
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
const StaffAccessScreen = lazy(() =>
  import('../features/settings').then((m) => ({ default: m.StaffAccessScreen })),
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
          <Route path={R.MENU_ADD_MANUAL.absPath} element={<RequirePermission perm="menu.add.entry"><MenuAddManualScreen /></RequirePermission>} />
          <Route path={R.MENU_AI_SNAP_PHOTOS.absPath} element={<RequirePermission perm="aisnap.use"><AiSnapPhotosScreen /></RequirePermission>} />
          <Route path={R.MENU_AI_SNAP_PROCESSING.absPath} element={<RequirePermission perm="aisnap.use"><AiSnapProcessingScreen /></RequirePermission>} />
          <Route path={R.MENU_AI_SNAP_REVIEW.absPath} element={<RequirePermission perm="aisnap.use"><AiSnapReviewScreen /></RequirePermission>} />
          <Route path={R.MENU_AI_SNAP.absPath} element={<RequirePermission perm="aisnap.use"><AiSnapPhotosScreen /></RequirePermission>} />
          <Route path={R.MENU_ADD.absPath} element={<RequirePermission perm="menu.add.entry"><MenuAddScreen /></RequirePermission>} />
          <Route path="/owner" element={<OwnerShell />}>
            <Route index element={<HomeRedirect />} />
            <Route path={R.DASHBOARD.relativePath} element={<RequirePermission perm="dashboard.view"><DashboardScreen /></RequirePermission>} />
            <Route path={R.ORDERS.relativePath} element={<RequirePermission perm="nav.owner.orders"><OrdersScreen /></RequirePermission>} />
            <Route path={R.MENU.relativePath} element={<RequirePermission perm="nav.owner.menus"><MenuListScreen /></RequirePermission>} />
            <Route path={R.MENU_GROUP.relativePath} element={<RequirePermission perm="nav.owner.menus"><MenuGroupScreen /></RequirePermission>} />
            <Route path={R.MENU_GROUP_CATEGORIES.relativePath} element={<RequirePermission perm="nav.owner.menus"><MenuGroupScreen /></RequirePermission>} />
            <Route path={R.MENU_GROUP_ADDONS.relativePath} element={<RequirePermission perm="nav.owner.menus"><MenuGroupScreen /></RequirePermission>} />
            <Route path={R.TABLES.relativePath} element={<RequirePermission perm="nav.owner.tables"><TablesScreen /></RequirePermission>} />
            <Route path={R.CUSTOMERS.relativePath} element={<RequirePermission perm="nav.owner.customers"><CustomersScreen /></RequirePermission>} />
            <Route path={R.CUSTOMER_DETAIL.relativePath} element={<RequirePermission perm="nav.owner.customers"><CustomerDetailScreen /></RequirePermission>} />
            <Route path={R.MORE.relativePath} element={<RequirePermission perm="nav.owner.more"><MoreScreen /></RequirePermission>} />
            <Route path={R.PAYOUTS.relativePath} element={<RequirePermission perm="finance.tab.overview"><FinanceSalesScreen /></RequirePermission>} />
            <Route path={R.PAYOUT_REQUESTS.relativePath} element={<RequirePermission perm="finance.tab.payouts"><PayoutRequestsScreen /></RequirePermission>} />
            <Route path={R.PAYOUT_DETAIL.relativePath} element={<RequirePermission perm="finance.tab.payouts"><PayoutRequestsScreen /></RequirePermission>} />
            <Route path={R.PAYOUT_ACCOUNTS.relativePath} element={<RequirePermission perm="finance.tab.accounts"><PayoutAccountsScreen /></RequirePermission>} />
            <Route path={R.REPORTS.relativePath} element={<RequirePermission perm="report.summary.view"><ReportsSummaryScreen /></RequirePermission>} />
            <Route path={R.REPORTS_SALES.relativePath} element={<RequirePermission perm="report.sales.view"><ReportsSalesScreen /></RequirePermission>} />
            <Route path={R.REPORTS_ORDERS.relativePath} element={<RequirePermission perm="report.orders.view"><ReportsOrdersScreen /></RequirePermission>} />
            <Route path={R.REPORTS_PAYMENTS.relativePath} element={<RequirePermission perm="report.payments.view"><ReportsPaymentsScreen /></RequirePermission>} />
            <Route path={R.REPORTS_WAITER_CALLS.relativePath} element={<RequirePermission perm="report.waiter-calls.view"><ReportsWaiterCallsScreen /></RequirePermission>} />
            {/* Standalone settings sub-flows first (more specific than the :roleId detail). */}
            <Route path={R.SETTINGS_STAFF_INVITE.relativePath} element={<RequirePermission perm="team.staff.invite"><InviteScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_STAFF_ACCESS.relativePath} element={<RequirePermission perm="team.staff.assign-role"><StaffAccessScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_BILLING_PLAN.relativePath} element={<RequirePermission perm="settings.tab.billing"><PlanScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_ROLE_NEW.relativePath} element={<RequirePermission perm="team.roles.create"><RoleEditorScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_ROLE_EDIT.relativePath} element={<RequirePermission perm="team.roles.update"><RoleEditorScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_ROLE.relativePath} element={<RequirePermission perm="team.roles.list"><RoleDetailScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_PREFERENCES.relativePath} element={<RequirePermission perm="settings.tab.preferences"><SettingsPreferencesScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_TAXES.relativePath} element={<RequirePermission perm="settings.tab.taxes"><SettingsTaxesScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_PAYOUTS.relativePath} element={<RequirePermission perm="settings.tab.payouts"><SettingsPayoutsScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_BILLING.relativePath} element={<RequirePermission perm="settings.tab.billing"><SettingsBillingScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_STAFF.relativePath} element={<RequirePermission perm="settings.tab.staff"><SettingsStaffScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_ROLES.relativePath} element={<RequirePermission perm="settings.tab.roles"><SettingsRolesScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_SECURITY.relativePath} element={<RequirePermission perm="settings.tab.security"><SettingsSecurityScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_AUDIT.relativePath} element={<RequirePermission perm="settings.tab.audit"><SettingsAuditScreen /></RequirePermission>} />
            <Route path={R.SETTINGS_PROFILE.relativePath} element={<RequirePermission perm="settings.tab.profile"><SettingsProfileDetailScreen /></RequirePermission>} />
            <Route path={R.SETTINGS.relativePath} element={<RequirePermission perm="settings.tab.profile"><SettingsProfileScreen /></RequirePermission>} />
          </Route>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="*" element={<NotFoundScreen />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
