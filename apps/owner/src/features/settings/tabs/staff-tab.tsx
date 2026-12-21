import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError, ROUTES, resolveError } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  ConfirmDialog,
  type DataTableColumn,
  DataTable,
  EmptyState,
  type MenuItem,
  Row,
  SegmentedControl,
  Spacer,
  Spinner,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { Plus, Users } from '@icons'
import { useRemoveStaff, useTeam, useUpdateStaff } from '../api/use-team'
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

/** A pending destructive/disable action awaiting confirmation. */
type PendingAction = { kind: 'remove' | 'disable' | 'enable'; staff: StaffView } | null

export function StaffTab() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { staff, roles, isLoading } = useTeam()
  const updateStaff = useUpdateStaff()
  const removeStaff = useRemoveStaff()
  const [filter, setFilter] = useState<StaffFilter>('all')
  const [pending, setPending] = useState<PendingAction>(null)

  const changeRole = (s: StaffView, roleId: string) => {
    if (roleId === s.roleId) return
    updateStaff.mutate(
      { id: s.id, patch: { roleId } },
      {
        onSuccess: () => toast(`${s.name}'s role updated.`, 'success'),
        onError: (e) =>
          toast(e instanceof ApiError ? resolveError(e).message : 'Could not change the role.', 'error'),
      },
    )
  }

  const runPending = () => {
    if (!pending) return
    const { kind, staff: s } = pending
    if (kind === 'remove') {
      removeStaff.mutate(s.id, {
        onSuccess: () => {
          toast(`${s.name} removed.`, 'success')
          setPending(null)
        },
        onError: (e) =>
          toast(e instanceof ApiError ? resolveError(e).message : 'Could not remove the member.', 'error'),
      })
      return
    }
    const active = kind === 'enable'
    updateStaff.mutate(
      { id: s.id, patch: { active } },
      {
        onSuccess: () => {
          toast(active ? `${s.name} can sign in again.` : `${s.name}'s access disabled.`, 'success')
          setPending(null)
        },
        onError: (e) =>
          toast(e instanceof ApiError ? resolveError(e).message : 'Could not update access.', 'error'),
      },
    )
  }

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
      // No per-user last-seen field on StaffView yet — show enrolment state honestly instead of a
      // fabricated "2 hours ago". (A real lastSeen lands with the auth last_seen_at work.)
      key: 'status-detail',
      header: 'Access',
      cell: (s) => (
        <Text tone="text-muted">
          {s.status === 'invited' ? 'Invite sent' : s.status === 'disabled' ? 'Sign-in disabled' : 'Can sign in'}
        </Text>
      ),
    },
  ]

  // Role change / disable / remove are all backed by the live API (PATCH /owner/staff/:id {roleId}
  // or {active}, DELETE /owner/staff/:id). Destructive + disable go through a confirm dialog.
  const rowActions = (s: StaffView): MenuItem[] => {
    const otherRoles = roles.filter((r) => r.id !== s.roleId)
    return [
      ...otherRoles.map((r) => ({
        label: `Change role to ${r.name}`,
        onSelect: () => changeRole(s, r.id),
      })),
      {
        label: s.status === 'disabled' ? 'Enable access' : 'Disable access',
        onSelect: () =>
          setPending({ kind: s.status === 'disabled' ? 'enable' : 'disable', staff: s }),
      },
      {
        label: 'Remove',
        destructive: true,
        onSelect: () => setPending({ kind: 'remove', staff: s }),
      },
    ]
  }

  const confirmCopy = (() => {
    if (!pending) return { title: '', description: '', confirmLabel: 'Confirm', danger: false }
    const name = pending.staff.name
    if (pending.kind === 'remove')
      return {
        title: `Remove ${name}?`,
        description:
          'They lose access to this restaurant and are taken off the team. Any session they already have ends within 15 minutes. You can invite them again later.',
        confirmLabel: 'Remove',
        danger: true,
      }
    if (pending.kind === 'disable')
      return {
        title: `Disable ${name}'s access?`,
        description:
          "They keep their role but can't sign in until you enable them again. Any active session ends within 15 minutes.",
        confirmLabel: 'Disable access',
        danger: true,
      }
    return {
      title: `Enable ${name}'s access?`,
      description: 'They can sign in again with their existing PIN / login.',
      confirmLabel: 'Enable access',
      danger: false,
    }
  })()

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

      {isLoading ? (
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      ) : staff.length === 0 ? (
        // note-2 #28: genuinely-no-staff gets the full elevated empty state (icon + CTA), same pattern
        // as Orders/Tables — not a bare grey line. The filter tabs + "Showing 0 of 0" footer would be
        // noise here, so they're hidden too; the in-table emptyState below is the different
        // filter-matched-nothing case (staff EXIST, this status filter is empty).
        <EmptyState
          icon={<Users size={24} />}
          title="No staff yet"
          message="Invite your team and choose what each person can do — waiters, kitchen staff or managers."
          action={
            <Button
              variant="primary"
              leftIcon={<Plus size={16} />}
              onClick={() => navigate(ROUTES.OWNER.SETTINGS_STAFF_INVITE.absPath)}
            >
              Invite staff
            </Button>
          }
          minHeight={320}
        />
      ) : (
        <>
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

      <ConfirmDialog
        open={pending !== null}
        title={confirmCopy.title}
        description={confirmCopy.description}
        confirmLabel={confirmCopy.confirmLabel}
        danger={confirmCopy.danger}
        loading={removeStaff.isPending || updateStaff.isPending}
        onConfirm={runPending}
        onCancel={() => setPending(null)}
      />
    </Stack>
  )
}
