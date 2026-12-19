import type { ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Box, Button, Center, Spinner, Stack, Text } from '@servd/ui'
import { Lock } from '@icons'
import { useAdminAuth } from './admin-auth'

/**
 * Auth guard: while the boot-time session restore runs, show a spinner; with no admin session, bounce
 * to the admin login. Wraps the whole authenticated shell.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { authenticated, loading } = useAdminAuth()
  if (loading) {
    return (
      <Center as="main" style={{ minHeight: '100dvh' }}>
        <Spinner size="lg" />
      </Center>
    )
  }
  if (!authenticated) {
    return <Navigate to={ROUTES.ADMIN.LOGIN.absPath} replace />
  }
  return <>{children}</>
}

/**
 * Permission guard: a deep-linked route the operator lacks the perm for renders a friendly "no
 * access" state (nav already hides it). Gate on `me.perms` — never a role→perm guess.
 */
export function RequirePerm({ perm, children }: { perm: string; children: ReactNode }) {
  const { can } = useAdminAuth()
  if (!can(perm)) {
    return <NoAccess />
  }
  return <>{children}</>
}

/** The "you don't have access" state shown when an operator deep-links a route their perms exclude. */
export function NoAccess() {
  const navigate = useNavigate()
  return (
    <Center as="section" style={{ minHeight: 360 }}>
      <Stack gap={4} align="center">
        <Box
          style={{
            width: 56,
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 14,
          }}
          className="bg-page text-text-muted"
        >
          <Lock size={24} />
        </Box>
        <Stack gap={1} align="center">
          <Text as="h2" size="lg" weight="semibold">
            No access
          </Text>
          <Text tone="text-muted" align="center">
            Your operator role doesn&apos;t include this area. Ask a super admin if you need it.
          </Text>
        </Stack>
        <Button variant="secondary" onClick={() => navigate(ROUTES.ADMIN.DASHBOARD.absPath)}>
          Back to dashboard
        </Button>
      </Stack>
    </Center>
  )
}
