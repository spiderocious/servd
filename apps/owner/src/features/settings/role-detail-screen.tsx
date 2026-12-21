import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Avatar, Badge, Box, Button, Divider, ErrorState, Grid, Row, Spinner, Stack, Text } from '@servd/ui'
import { Lock } from '@icons'
import { useRole } from './api/use-team'
import { useTeam } from './api/use-team'
import {
  PERMISSION_GROUPS,
  PERMISSION_ICON,
  TOTAL_PERMISSIONS,
  peopleLabel,
  roleDescription,
} from './parts/permission-catalogue'
import { toneForId } from './widgets/person-cell'
import { RolePageHeader } from './widgets/role-page-header'
import { SettingsPage } from './widgets/settings-chrome'

export function RoleDetailScreen() {
  const { roleId } = useParams()
  const navigate = useNavigate()
  const { role, isLoading, isError, refetch } = useRole(roleId)
  const { staff } = useTeam()

  // A failed read: show an honest error (don't fall through to the not-found redirect on a
  // transient network/CORS failure — that would silently bounce the operator to the roles list).
  if (isError) {
    return (
      <SettingsPage>
        <ErrorState onRetry={refetch} message="Couldn't load this role. Check your connection and try again." />
      </SettingsPage>
    )
  }
  if (!isLoading && !role) {
    return <Navigate to={ROUTES.OWNER.SETTINGS_ROLES.absPath} replace />
  }
  if (!role) {
    return (
      <SettingsPage>
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      </SettingsPage>
    )
  }

  const isOwner = role.kind === 'owner'
  const isImmutable = role.kind === 'owner' || role.kind === 'builtin'
  const members = staff.filter((s) => s.roleId === role.id)
  const on = new Set(role.permissions)
  const editPath = ROUTES.OWNER.SETTINGS_ROLE_EDIT.absPath.replace(':roleId', role.id)

  const stats = [
    { label: 'People', value: peopleLabel(members.length) },
    { label: 'Permissions', value: isOwner ? 'Everything' : `${role.permissions.length} of ${TOTAL_PERMISSIONS}` },
    { label: 'Branches', value: isOwner || !role.branchOnly ? 'All branches' : 'Own branches only' },
  ]

  return (
    <SettingsPage>
      <RolePageHeader
        title={role.name}
        subtitle={roleDescription(role) ?? 'No description'}
        badge={
          role.kind === 'custom' ? (
            <Badge variant="brand">Custom</Badge>
          ) : isImmutable ? (
            <Badge variant="default">
              <Row gap={1} align="center">
                <Lock size={12} />
                <span>Can&apos;t be changed</span>
              </Row>
            </Badge>
          ) : null
        }
        actions={
          <Button variant={isImmutable ? 'secondary' : 'primary'} onClick={() => navigate(editPath)}>
            {isImmutable ? 'View permissions' : 'Edit role'}
          </Button>
        }
      />

      <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
        <Grid cols={3} gap={1}>
          {stats.map((s) => (
            <Box key={s.label} px={5} py={4}>
              <Stack gap={1}>
                <Text size="sm" tone="text-muted">
                  {s.label}
                </Text>
                <Text weight="semibold">{s.value}</Text>
              </Stack>
            </Box>
          ))}
        </Grid>
      </Box>

      {/* People + permissions panels: 2-up on desktop, stacked on tablet + phone (note-2 #9). */}
      <Grid cols={{ base: 1, lg: 2 }} gap={5}>
        <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
          <Box bg="page" px={5} py={3}>
            <Row gap={3} align="center">
              <Text size="sm" weight="semibold" style={{ flex: 1 }}>
                People with this role
              </Text>
              <Text size="sm" tone="text-muted">
                {members.length}
              </Text>
            </Row>
          </Box>
          {members.length === 0 ? (
            <Box px={5} py={5}>
              <Stack gap={3} align="start">
                <Text size="sm" tone="text-muted">
                  No one has this role yet. Invite someone into it.
                </Text>
                <Button variant="secondary" onClick={() => navigate(ROUTES.OWNER.SETTINGS_STAFF_INVITE.absPath)}>
                  Invite staff
                </Button>
              </Stack>
            </Box>
          ) : (
            <Stack>
              {members.map((m) => (
                <Box key={m.id}>
                  <Divider />
                  <Box px={5} py={3}>
                    <Row gap={3} align="center">
                      <Avatar name={m.name} tone={toneForId(m.id)} size="sm" />
                      <Stack style={{ minWidth: 0 }}>
                        <Text weight="medium">{m.name}</Text>
                        <Text size="sm" tone="text-muted">
                          {m.email ?? m.phone ?? '—'}
                        </Text>
                      </Stack>
                    </Row>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>

        <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
          <Box bg="page" px={5} py={3}>
            <Row gap={3} align="center">
              <Text size="sm" weight="semibold" style={{ flex: 1 }}>
                What they can do
              </Text>
              <button
                type="button"
                onClick={() => navigate(editPath)}
                style={{ font: 'inherit', color: 'var(--color-text-link)', cursor: 'pointer' }}
              >
                {isOwner ? 'See all' : 'Change'}
              </button>
            </Row>
          </Box>
          {PERMISSION_GROUPS.map((g) => {
            const enabled = g.permissions.filter((p) => on.has(p.id))
            return (
              <Box key={g.id}>
                <Divider />
                <Box px={5} py={3}>
                  <Stack gap={2}>
                    <Row gap={2} align="baseline">
                      <Text weight="medium" size="sm">
                        {g.name}
                      </Text>
                      <Text size="sm" tone="text-muted">
                        {enabled.length} of {g.permissions.length}
                      </Text>
                    </Row>
                    {enabled.length === 0 ? (
                      <Text size="sm" tone="text-muted">
                        No access
                      </Text>
                    ) : (
                      <Row gap={2} style={{ flexWrap: 'wrap' }}>
                        {enabled.map((p) => {
                          const Icon = PERMISSION_ICON[p.id]
                          return (
                            <Box key={p.id} bg="action-secondary-bg" radius="pill" px={2} py={1}>
                              <Row gap={1} align="center">
                                <Icon size={14} />
                                <Text size="sm">{p.name}</Text>
                              </Row>
                            </Box>
                          )
                        })}
                      </Row>
                    )}
                  </Stack>
                </Box>
              </Box>
            )
          })}
        </Box>
      </Grid>
    </SettingsPage>
  )
}
