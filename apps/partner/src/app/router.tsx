import { Navigate, Route, Routes } from 'react-router-dom'
import { Box, Spinner } from '@servd/ui'
import { usePartnerAuth } from './partner-auth'
import { LoginScreen } from '../features/login/login-screen'
import { DashboardScreen } from '../features/dashboard/dashboard-screen'

function Loading() {
  return (
    <Box style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Spinner />
    </Box>
  )
}

/**
 * The partner app routes. Two states: logged out → the login screen; logged in → the dashboard.
 * (Sign-up, payouts and settings reuse the same shell + @servd/ui and follow in later slices.)
 */
export function PartnerRouter() {
  const { authenticated, loading } = usePartnerAuth()

  if (loading) return <Loading />

  if (!authenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginScreen />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<DashboardScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
