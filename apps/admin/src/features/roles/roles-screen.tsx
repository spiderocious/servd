import { useMemo, useState } from 'react'
import { CATALOGUE } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'
import { useCan } from '@servd/cosmos'
import { Badge, Button, Checkbox, DataTable, ErrorState, FormField, Input, Modal, QueryState, Row, Spacer, Stack, Text } from '@servd/ui'
import type { DataTableColumn, MenuItem } from '@servd/ui'
import { Plus } from '@icons'
import { useOperatorRoles, useResetOperatorRole, useSaveOperatorRole } from './api/use-roles'
import type { OperatorRole } from './api/use-roles'

/**
 * Admin · Operator roles.
 *
 * @figma-screen Admin · Roles (no Figma design — built in the same visual language as Operators)
 * @figma-status no-design
 * @route /admin/roles
 *
 * Every operator role is a list of permissions, editable like a restaurant role. The four built-in
 * roles can be edited and reset to default; Super admin is fixed (the recovery role). You can only put
 * permissions in a role that you hold yourself (the server enforces it and says so).
 */
const ASSIGNABLE = (Object.keys(CATALOGUE) as PermKey[]).filter((k) => {
  const p = CATALOGUE[k]
  return p.domain === 'admin' && p.grantable && p.kind !== 'self' && p.kind !== 'gate'
})

const GROUP_OF = (k: string) => k.split('.')[1] ?? 'other'
const GROUPS = [...new Set(ASSIGNABLE.map(GROUP_OF))]

export function RolesScreen() {
  const rolesQ = useOperatorRoles()
  const reset = useResetOperatorRole()
  const canCreate = useCan('admin.roles.create')
  const canEdit = useCan('admin.roles.update')
  const [editing, setEditing] = useState<OperatorRole | 'new' | null>(null)

  const columns: DataTableColumn<OperatorRole>[] = useMemo(
    () => [
      { key: 'name', header: 'Role', cardTitle: true, cell: (r) => <Text weight="medium">{r.name}</Text> },
      {
        key: 'kind',
        header: 'Type',
        cell: (r) => <Badge variant={r.builtin ? 'default' : 'brand'}>{r.builtin ? 'Built-in' : 'Custom'}</Badge>,
      },
      { key: 'count', header: 'Permissions', align: 'end', cell: (r) => <Text>{r.permissions.length}</Text> },
    ],
    [],
  )

  const rowActions = (r: OperatorRole): MenuItem[] =>
    !canEdit || r.key === 'super_admin'
      ? []
      : [
          { label: 'Edit permissions', onSelect: () => setEditing(r) },
          ...(r.builtin ? [{ label: 'Reset to default', onSelect: () => reset.mutate(r.key) }] : []),
        ]

  return (
    <Stack gap={6}>
      <Row gap={4} align="center">
        <Text as="h1" size="display" weight="medium">
          Roles
        </Text>
        <Spacer grow />
        {canCreate ? (
          <Button variant="primary" leftIcon={<Plus size={16} />} onClick={() => setEditing('new')}>
            New role
          </Button>
        ) : null}
      </Row>
      <QueryState
        query={rolesQ}
        skeleton={<DataTable label="Roles" columns={columns} rows={[]} rowKey={(r) => r.key} loading />}
        error={(_e, retry) => <ErrorState title="Couldn't load roles" message="Try again in a moment." onRetry={retry} />}
      >
        {(data) => <DataTable label="Roles" columns={columns} rows={data} rowKey={(r) => r.key} rowActions={rowActions} />}
      </QueryState>
      {editing ? <RoleModal key={editing === 'new' ? 'new' : editing.key} role={editing === 'new' ? null : editing} onClose={() => setEditing(null)} /> : null}
    </Stack>
  )
}

function RoleModal({ role, onClose }: { role: OperatorRole | null; onClose: () => void }) {
  const save = useSaveOperatorRole()
  const [name, setName] = useState(role?.name ?? '')
  const [perms, setPerms] = useState<string[]>(role?.permissions ?? [])
  const toggle = (k: string, on: boolean) => setPerms((cur) => (on ? [...cur, k] : cur.filter((x) => x !== k)))

  return (
    <Modal open title={role ? `Edit ${role.name}` : 'New operator role'} onClose={onClose}>
      <Stack gap={5}>
        <FormField label="Name" htmlFor="role-name" required>
          <Input id="role-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        {GROUPS.map((g) => (
          <Stack key={g} gap={2}>
            <Text weight="semibold" size="sm">
              {g.replace('-', ' ')}
            </Text>
            {ASSIGNABLE.filter((k) => GROUP_OF(k) === g).map((k) => (
              <Row key={k} gap={3} align="center">
                <Checkbox checked={perms.includes(k)} aria-label={CATALOGUE[k].label} onChange={(e) => toggle(k, e.target.checked)} />
                <Text size="sm">{CATALOGUE[k].label}</Text>
              </Row>
            ))}
          </Stack>
        ))}
        <Row gap={3} justify="end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={save.isPending}
            disabled={!name.trim()}
            onClick={() => save.mutate({ key: role?.key ?? null, input: { name: name.trim(), permissions: perms } }, { onSuccess: onClose })}
          >
            Save role
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
