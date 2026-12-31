import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Spinner } from '@servd/ui'
import { usePartnerAuth } from './partner-auth'
import { PartnerShell } from './shell/partner-shell'
import { LoginScreen } from '../features/login/login-screen'
import { SignUpScreen } from '../features/signup/signup-screen'
import { DashboardScreen } from '../features/dashboard/dashboard-screen'
import { PayoutsScreen } from '../features/payouts/payouts-screen'
import { SettingsScreen } from '../features/settings/settings-screen'

function Loading() {
  return (
    <Box style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Spinner />
    </Box>
  )
}

/**
 * The partner app routes. Logged out → login / sign-up. Logged in → the `AppShell`-based shell
 * wrapping the three sections: Referrals (the dashboard, at the origin root), Payouts, Settings.
 * Sprint 019 F2.
 */
export function PartnerRouter() {
  const { authenticated, loading } = usePartnerAuth()

  if (loading) return <Loading />

  if (!authenticated) {
    return (
      <Routes>
        <Route path={ROUTES.PARTNER.LOGIN.absPath} element={<LoginScreen />} />
        <Route path={ROUTES.PARTNER.SIGN_UP.absPath} element={<SignUpScreen />} />
        <Route path="*" element={<Navigate to={ROUTES.PARTNER.LOGIN.absPath} replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<PartnerShell />}>
        <Route path={ROUTES.PARTNER.REFERRALS.absPath} element={<DashboardScreen />} />
        <Route path={ROUTES.PARTNER.PAYOUTS.absPath} element={<PayoutsScreen />} />
        <Route path={ROUTES.PARTNER.SETTINGS.absPath} element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to={ROUTES.PARTNER.REFERRALS.absPath} replace />} />
      </Route>
    </Routes>
  )
}
