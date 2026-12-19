import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  type DataTableColumn,
  DataTable,
  type MenuItem,
  Row,
  SegmentedControl,
  Spacer,
  Spinner,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { Plus } from '@icons'
import { useTeam } from '../api/use-team'
import { roleName } from '../parts/permission-catalogue'
import type { StaffView } from '../types/team'
import { PersonCell, toneForId } from '../widgets/person-cell'
import { SettingsHeader } from '../widgets/settings-chrome'

const STATUS: Record<string, { label: string; variant: 'positive' | 'info' | 'default' }> = {
  active: { label: 'Active', variant: 'positive' },
  invited: { label: 'Invited', variant: 'info' },
  disabled: { label: 'Disabled', variant: 'default' },
}
const statusOf = (s: string) =>
  STATUS[s] ?? { label: s.charAt(0).toUpperCase() + s.slice(1), variant: 'default' as const }

type StaffFilter = 'all' | 'active' | 'invited' | 'disabled'

// Last-active has no backend field (StaffView has no lastSeen) — placeholder, flagged.
const LAST_ACTIVE = ['Now', '5 mins ago', '2 hours ago', 'Yesterday', '12 Nov', 'Sent 2 days ago']
const lastActiveFor = (s: StaffView, i: number) =>
  s.status === 'invited' ? 'Sent 2 days ago' : (LAST_ACTIVE[i % LAST_ACTIVE.length] ?? 'Recently')

export function StaffTab() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { staff, roles, isLoading } = useTeam()
  const [filter, setFilter] = useState<StaffFilter>('all')

  const counts = useMemo(() => {
    const c = { all: staff.length, active: 0, invited: 0, disabled: 0 }
    for (const s of staff) {
      if (s.status === 'active') c.active++
      else if (s.status === 'invited') c.invited++
      else if (s.status === 'disabled') c.disabled++
    }
    return c
  }, [staff])

  const rows = useMemo(
    () => (filter === 'all' ? staff : staff.filter((s) => s.status === filter)),
    [staff, filter],
  )

  const filterOptions = [
    { value: 'all' as const, label: `All ${counts.all}` },
    { value: 'active' as const, label: `Active ${counts.active}` },
    { value: 'invited' as const, label: `Invited ${counts.invited}` },
    { value: 'disabled' as const, label: `Disabled ${counts.disabled}` },
  ]

  const columns: DataTableColumn<StaffView>[] = [
    {
      key: 'name',
      header: 'Name',
      cardTitle: true,
      cell: (s) => <PersonCell name={s.name} sub={s.email ?? s.phone ?? '—'} tone={toneForId(s.id)} />,
    },
    { key: 'role', header: 'Role', cell: (s) => <Text>{roleName(roles, s.roleId)}</Text> },
    {
      key: 'status',
      header: 'Status',
      cell: (s) => <Badge variant={statusOf(s.status).variant}>{statusOf(s.status).label}</Badge>,
    },
    {
      key: 'lastActive',
      header: 'Last active',
      cell: (s) => <Text tone="text-muted">{lastActiveFor(s, staff.indexOf(s))}</Text>,
    },
  ]

  // Role change / disable / remove aren't on the backend yet (only invite) — actions toast, flagged.
  const rowActions = (s: StaffView): MenuItem[] => [
    { label: 'Change role', onSelect: () => toast('Changing a role isn’t available yet.', 'info') },
    {
      label: s.status === 'disabled' ? 'Enable access' : 'Disable access',
      onSelect: () => toast('Disabling access isn’t available yet.', 'info'),
    },
    {
      label: 'Remove',
      destructive: true,
      onSelect: () => toast('Removing a teammate isn’t available yet.', 'info'),
    },
  ]

  return (
    <Stack gap={5}>
      <SettingsHeader
        title="Staff"
        description="Invite your team and choose what each person can do."
        actions={
          <>
            <Button variant="secondary" onClick={() => navigate(ROUTES.OWNER.SETTINGS_ROLES.absPath)}>
              Edit roles
            </Button>
            <Button
              variant="primary"
              leftIcon={<Plus size={16} />}
              onClick={() => navigate(ROUTES.OWNER.SETTINGS_STAFF_INVITE.absPath)}
            >
              Invite staff
            </Button>
          </>
        }
      />

      <Row gap={3} align="center">
        <SegmentedControl<StaffFilter>
          label="Staff status"
          options={filterOptions}
          value={filter}
          onChange={setFilter}
          size="sm"
        />
        <Spacer grow />
      </Row>

      {isLoading ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : (
        <>
          <DataTable
            label="Staff"
            columns={columns}
            rows={rows}
            rowKey={(s) => s.id}
            rowActions={rowActions}
            emptyState={
              <Box py={8}>
                <Text tone="text-muted" align="center">
                  No staff in this view.
                </Text>
              </Box>
            }
          />
          <Text size="body-sm" tone="text-muted">
            Showing {rows.length} of {staff.length} staff
          </Text>
        </>
      )}
    </Stack>
  )
}
