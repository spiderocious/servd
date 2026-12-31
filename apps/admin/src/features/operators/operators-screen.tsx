import { useMemo, useState } from 'react'
import {
  Badge,
  Button,
  ConfirmDialog,
  DataTable,
  ErrorState,
  FormField,
  Input,
  Modal,
  QueryState,
  Row,
  Select,
  Spacer,
  Stack,
  Text,
} from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { Plus } from '@icons'
import { useCreateOperator, useOperators, useUpdateOperator } from './api/use-operators'
import { useOperatorRoles } from '../roles/api/use-roles'
import type { AdminView } from '../../api/types'

/**
 * Admin · Operators (super_admin).
 *
 * @figma-screen Admin · Operators (no Figma design — built in the owner visual language)
 * @figma-status no-design
 * @route /admin/operators
 *
 * The operator roster: a DataTable of platform operators with per-row actions (change role,
 * activate/deactivate) and an "Invite operator" modal (OTP-based — no password; the operator verifies
 * on first sign-in). Gated on `admin:users` (super_admin in practice).
 */
/** The roles an operator can hold come from the server (built-ins plus any a super admin created). */
function useRoleOptions(): { value: string; label: string }[] {
  const { data } = useOperatorRoles()
  return (data ?? []).map((r) => ({ value: r.key, label: r.name }))
}

function roleLabel(role: string, options: { value: string; label: string }[]): string {
  return options.find((r) => r.value === role)?.label ?? role
}

export function OperatorsScreen() {
  const ROLES = useRoleOptions()
  const operatorsQ = useOperators()
  const update = useUpdateOperator()
  const [inviteOpen, setInviteOpen] = useState(false)
  const [roleEdit, setRoleEdit] = useState<AdminView | null>(null)
  // Deactivating an operator revokes their console access, so it goes behind a confirm (AD2-F2).
  // Re-activating is harmless and stays immediate.
  const [deactivateTarget, setDeactivateTarget] = useState<AdminView | null>(null)

  function confirmDeactivate() {
    const target = deactivateTarget
    if (!target) return
    update.mutate(
      { id: target.id, req: { active: false } },
      { onSuccess: () => setDeactivateTarget(null) },
    )
  }

  const columns: DataTableColumn<AdminView>[] = useMemo(
    () => [
      {
        key: 'name',
        header: 'Operator',
        cardTitle: true,
        cell: (o) => (
          <Stack gap={1}>
            <Text weight="medium">{o.name || o.email}</Text>
            <Text size="body-sm" tone="text-muted">
              {o.email}
            </Text>
          </Stack>
        ),
      },
      { key: 'role', header: 'Role', cell: (o) => <Badge variant="brand">{roleLabel(o.role, ROLES)}</Badge> },
      {
        key: 'status',
        header: 'Status',
        cell: (o) => (
          <Badge variant={o.active ? 'positive' : 'default'}>{o.active ? 'Active' : 'Inactive'}</Badge>
        ),
      },
      {
        key: 'lastSeen',
        header: 'Last seen',
        align: 'end',
        cell: (o) => (
          <Text size="body-sm" tone="text-muted">
            {o.lastSeenAt ? formatWhen(o.lastSeenAt) : 'Never'}
          </Text>
        ),
      },
    ],
    [ROLES],
  )

  const rowActions = (o: AdminView): MenuItem[] => [
    { label: 'Change role', onSelect: () => setRoleEdit(o) },
    {
      label: o.active ? 'Deactivate' : 'Activate',
      onSelect: () =>
        o.active ? setDeactivateTarget(o) : update.mutate({ id: o.id, req: { active: true } }),
    },
  ]

  return (
    <Stack gap={6}>
      <Row gap={4} align="center">
        <Text as="h1" size="display" weight="medium">
          Operators
        </Text>
        <Spacer grow />
        <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setInviteOpen(true)}>
          Invite operator
        </Button>
      </Row>

      <QueryState
        query={operatorsQ}
        skeleton={<DataTable label="Operators" columns={columns} rows={[]} rowKey={(o) => o.id} loading />}
        error={(_err, retry) => (
          <ErrorState title="Couldn't load operators" message="Try again in a moment." onRetry={retry} />
        )}
      >
        {(data) => (
          <DataTable
            label="Operators"
            columns={columns}
            rows={data}
            rowKey={(o) => o.id}
            rowActions={rowActions}
            emptyState={
              <Stack gap={2} align="center">
                <Text weight="medium">No operators yet</Text>
              </Stack>
            }
          />
        )}
      </QueryState>

      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
      {/* key remounts the modal per operator so the role select re-seeds from the right row. */}
      {roleEdit ? <RoleModal key={roleEdit.id} operator={roleEdit} onClose={() => setRoleEdit(null)} /> : null}

      <ConfirmDialog
        open={deactivateTarget !== null}
        title={`Deactivate ${deactivateTarget?.name || deactivateTarget?.email || 'operator'}?`}
        description="They'll lose access to the admin console immediately. You can reactivate them later."
        confirmLabel="Deactivate"
        cancelLabel="Cancel"
        loading={update.isPending}
        onConfirm={confirmDeactivate}
        onCancel={() => setDeactivateTarget(null)}
      />
    </Stack>
  )
}

function InviteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ROLES = useRoleOptions()
  const create = useCreateOperator()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState<string>('support')

  function reset() {
    setEmail('')
    setName('')
    setRole('support')
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    create.mutate(
      { email: email.trim(), name: name.trim(), role },
      {
        onSuccess: () => {
          onClose()
          reset()
        },
      },
    )
  }

  return (
    <Modal open={open} title="Invite operator" onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Stack gap={5}>
          <Text size="body-sm" tone="text-muted">
            The operator signs in with an email OTP — no password is set here; they verify on first
            sign-in.
          </Text>
          <FormField label="Work email" htmlFor="op-email" required>
            <Input id="op-email" type="email" placeholder="name@servd.africa" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormField>
          <FormField label="Name" htmlFor="op-name" hint="Optional.">
            <Input id="op-name" value={name} onChange={(e) => setName(e.target.value)} />
          </FormField>
          <FormField label="Role" htmlFor="op-role" required>
            <Select id="op-role" value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </Select>
          </FormField>
          <Row gap={3} justify="end">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={create.isPending} disabled={!email.trim()}>
              Send invite
            </Button>
          </Row>
        </Stack>
      </form>
    </Modal>
  )
}

function RoleModal({ operator, onClose }: { operator: AdminView; onClose: () => void }) {
  const ROLES = useRoleOptions()
  const update = useUpdateOperator()
  const [role, setRole] = useState<string>(operator.role)

  function submit() {
    update.mutate({ id: operator.id, req: { role } }, { onSuccess: onClose })
  }

  return (
    <Modal open title={`Change role — ${operator.name || operator.email}`} onClose={onClose}>
      <Stack gap={5}>
        <FormField label="Role" htmlFor="role-edit">
          <Select id="role-edit" value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </Select>
        </FormField>
        <Row gap={3} justify="end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" loading={update.isPending} onClick={submit}>
            Save role
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}

function formatWhen(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}
