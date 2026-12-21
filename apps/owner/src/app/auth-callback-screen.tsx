import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuthCallback } from '@servd/api'
import { Button, Center, Spinner, Stack, Text } from '@servd/ui'

/**
 * Owner · /auth/callback — the return leg of the cross-app login handoff (sprint 011).
 *
 * The accounts app redirects here with `?code=<one-time-code>`. `useAuthCallback` exchanges it
 * (via react-query `useMutation`) for the real tokens and establishes the session. On success we
 * land on the dashboard; on failure we show the error and a link back to sign in. Rendered OUTSIDE
 * `RequireAuth` — this screen is what CREATES the session, so it must not be behind the guard.
 */
export function AuthCallbackScreen() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { status, error } = useAuthCallback(params.get('code'), 'owner')

  if (status === 'success') {
    return <Navigate to={ROUTES.OWNER.DASHBOARD.absPath} replace />
  }

  if (status === 'error') {
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Stack gap={4} align="center" style={{ maxWidth: 360, textAlign: 'center' }}>
          <Text as="h1" size="xl" weight="medium">
            Couldn’t finish signing in
          </Text>
          <Text tone="text-muted">{error}</Text>
          <Button variant="primary" onClick={() => navigate(ROUTES.ROOT.absPath, { replace: true })}>
            Back to sign in
          </Button>
        </Stack>
      </Center>
    )
  }

  return (
    <Center as="main" style={{ minHeight: '100dvh' }}>
      <Spinner size="lg" />
    </Center>
  )
}
