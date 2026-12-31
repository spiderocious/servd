import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Center, Spinner } from '@servd/ui'
import { NotFoundScreen } from './not-found-screen'

const LoginScreen = lazy(() =>
  import('../features/login').then((m) => ({ default: m.LoginScreen })),
)
const SignupScreen = lazy(() =>
  import('../features/signup').then((m) => ({ default: m.SignupScreen })),
)
const OnboardingScreen = lazy(() =>
  import('../features/onboarding').then((m) => ({ default: m.OnboardingScreen })),
)

function RouteFallback() {
  return (
    <Center style={{ minHeight: '100dvh' }}>
      <Spinner size="lg" />
    </Center>
  )
}

/**
 * The accounts app routes. No auth guard — accounts never renders an authenticated surface; it signs
 * a user in and hands a one-time code back to the originating app. `/login` is the cross-app sign-in
 * front door (owner/kitchen/waiter redirect here); `/signup` is new-business onboarding. Anything else
 * falls back to `/login` (which itself shows a clean error if the handoff query params are missing).
 */
export function AccountsRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={ROUTES.ACCOUNTS.LOGIN.absPath} element={<LoginScreen />} />
        <Route path={ROUTES.ACCOUNTS.SIGN_UP.absPath} element={<SignupScreen />} />
        <Route path={ROUTES.ACCOUNTS.ONBOARDING.absPath} element={<OnboardingScreen />} />
        <Route path="/" element={<Navigate to={ROUTES.ACCOUNTS.LOGIN.absPath} replace />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </Suspense>
  )
}
