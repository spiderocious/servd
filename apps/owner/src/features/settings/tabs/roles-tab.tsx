import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Badge, Box, Button, Divider, Row, Spinner, Stack, Text } from '@servd/ui'
import { ChevronRight, Lock, Plus } from '@icons'
import { useTeam } from '../api/use-team'
import { CUSTOM_ROLE_LIMIT, peopleLabel, roleDescription } from '../parts/permission-catalogue'

export function RolesTab() {
  const navigate = useNavigate()
  const { roles, staff, isLoading } = useTeam()

  const customCount = roles.filter((r) => r.kind === 'custom').length
  const atLimit = customCount >= CUSTOM_ROLE_LIMIT
  const rolePath = (id: string) => ROUTES.OWNER.SETTINGS_ROLE.absPath.replace(':roleId', id)

  return (
    <Stack gap={5}>
      <Stack gap={1}>
        <Text as="h2" size="lg" weight="semibold">
          Roles
        </Text>
        <Text size="sm" tone="text-muted">
          Add or customise roles to control what each person on your team can see and do.
        </Text>
      </Stack>

      {isLoading ? (
        <Box py={6}>
          <Spinner size="lg" />
        </Box>
      ) : (
        <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
          <Stack>
            {roles.map((r, i) => {
              const count = staff.filter((s) => s.roleId === r.id).length
              const locked = r.kind === 'owner' || r.kind === 'builtin'
              return (
                <Box key={r.id}>
                  {i > 0 ? <Divider /> : null}
                  <button
                    type="button"
                    onClick={() => navigate(rolePath(r.id))}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '18px 20px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      background: 'transparent',
                      font: 'inherit',
                      color: 'inherit',
                    }}
                  >
                    <Row gap={4} align="center">
                      <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
                        <Row gap={2} align="center" style={{ flexWrap: 'wrap' }}>
                          <Text weight="semibold">{r.name}</Text>
                          {locked ? (
                            <Badge variant="default">
                              <Row gap={1} align="center">
                                <Lock size={12} />
                                <span>Can&apos;t be changed</span>
                              </Row>
                            </Badge>
                          ) : (
                            <Badge variant="brand">Custom</Badge>
                          )}
                        </Row>
                        <Text size="sm" tone="text-muted">
                          {roleDescription(r) ?? 'No description'}
                        </Text>
                      </Stack>
                      <Text size="sm" tone="text-muted">
                        {peopleLabel(count)}
                      </Text>
                      <ChevronRight size={18} />
                    </Row>
                  </button>
                </Box>
              )
            })}
          </Stack>
        </Box>
      )}

      {/* Create-a-custom-role card sits below the role list (Figma 208:63484). */}
      <Box border="border" radius="card" bg="panel" p={5}>
        <Stack gap={3}>
          <Text weight="semibold">
            {atLimit ? `${customCount} of ${CUSTOM_ROLE_LIMIT} custom roles used` : 'Create a custom role'}
          </Text>
          <Text size="sm" tone="text-muted">
            {atLimit
              ? `You've reached the limit of ${CUSTOM_ROLE_LIMIT} custom roles. Edit an existing one instead.`
              : 'Build a role with exactly the permissions you need, like Supervisor or Bartender. Custom roles are on the Pro plan and above.'}
          </Text>
          <Row gap={3} align="center" style={{ flexWrap: 'wrap' }}>
            <Button
              variant="primary"
              leftIcon={<Plus size={16} />}
              disabled={atLimit}
              onClick={() => navigate(ROUTES.OWNER.SETTINGS_ROLE_NEW.absPath)}
            >
              Create role
            </Button>
            <Button variant="secondary" onClick={() => navigate(ROUTES.OWNER.SETTINGS_BILLING_PLAN.absPath)}>
              Compare plans
            </Button>
          </Row>
        </Stack>
      </Box>
    </Stack>
  )
}
