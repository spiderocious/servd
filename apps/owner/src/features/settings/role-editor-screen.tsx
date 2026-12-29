import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Badge, Box, Button, ConfirmDialog, ErrorState, FormField, Input, Row, Select, Spinner, Textarea, useToast } from '@servd/ui'
import { Globe, Lock, Store } from '@icons'
import { useCreateRole, useRole, useTeam, useUpdateRole } from './api/use-team'
import {
  ALL_PERMISSIONS,
  type PermissionId,
  PERMISSION_NAME,
  TOTAL_PERMISSIONS,
  peopleLabel,
} from './parts/permission-catalogue'
import { PermissionTables } from './widgets/permission-tables'
import { RolePageHeader } from './widgets/role-page-header'
import { FormActions, SettingsSection, ToggleTile } from './widgets/settings-chrome'
import { SettingsPage } from './widgets/settings-chrome'

const sameSet = (a: PermissionId[], b: PermissionId[]) =>
  a.length === b.length && a.every((p) => b.includes(p))

const rolePath = (id: string) => ROUTES.OWNER.SETTINGS_ROLE.absPath.replace(':roleId', id)

export function RoleEditorScreen() {
  const { roleId } = useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const isNew = !roleId
  const { role: existing, roles, isLoading, isError, refetch } = useRole(roleId)
  const { staff } = useTeam()
  const createRole = useCreateRole()
  const updateRole = useUpdateRole(roleId ?? '')

  const [name, setName] = useState(existing?.name ?? '')
  // FLAG-28: backend RoleInput has no `description` field yet; this is a UI-only textarea to match
  // Figma (not persisted on create/update).
  const [description, setDescription] = useState('')
  const [startFrom, setStartFrom] = useState('blank')
  const [perms, setPerms] = useState<PermissionId[]>((existing?.permissions as PermissionId[]) ?? [])
  const [branchOnly, setBranchOnly] = useState(existing?.branchOnly ?? false)
  const [nameTried, setNameTried] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const [confirmUpdate, setConfirmUpdate] = useState(false)

  const syncedFor = useRef<string | null>(null)
  useEffect(() => {
    if (!existing || syncedFor.current === existing.id) return
    syncedFor.current = existing.id
    setName(existing.name)
    setPerms((existing.permissions as PermissionId[]) ?? [])
    setBranchOnly(!!existing.branchOnly)
  }, [existing])

  // Editing an existing role whose load failed: show an honest error with retry instead of falling
  // through to the not-found redirect (a transient failure shouldn't bounce to the roles list).
  if (!isNew && isError) {
    return (
      <SettingsPage>
        <ErrorState onRetry={refetch} message="Couldn't load this role. Check your connection and try again." />
      </SettingsPage>
    )
  }
  if (!isLoading && !isNew && !existing) {
    return <Navigate to={ROUTES.OWNER.SETTINGS_ROLES.absPath} replace />
  }
  if (!isNew && !existing) {
    return (
      <SettingsPage>
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      </SettingsPage>
    )
  }

  const isImmutable = existing?.kind === 'owner' || existing?.kind === 'builtin'
  const readOnly = !!isImmutable
  const editableDetails = isNew || existing?.kind === 'custom'
  const members = existing ? staff.filter((s) => s.roleId === existing.id) : []
  const fullAccess = perms.length === TOTAL_PERMISSIONS

  const copySources = roles.filter((r) => r.kind === 'builtin')
  const trimmedName = name.trim()
  const nameTaken = roles.some(
    (r) => r.id !== existing?.id && r.name.toLowerCase() === trimmedName.toLowerCase(),
  )
  const nameError = !trimmedName
    ? 'Give this role a name'
    : nameTaken
      ? `There's already a role called ${trimmedName}`
      : null

  const existingPerms = (existing?.permissions as PermissionId[]) ?? []
  const dirty = isNew
    ? trimmedName !== '' || perms.length > 0
    : !!existing &&
      (!sameSet(perms, existingPerms) || branchOnly !== !!existing.branchOnly || trimmedName !== existing.name)
  const added = existing ? perms.filter((p) => !existingPerms.includes(p)) : []
  const removed = existing ? existingPerms.filter((p) => !perms.includes(p)) : []

  const leave = () => navigate(existing ? rolePath(existing.id) : ROUTES.OWNER.SETTINGS_ROLES.absPath)

  function onStartFrom(id: string) {
    setStartFrom(id)
    if (id === 'blank') setPerms([])
    else setPerms((roles.find((r) => r.id === id)?.permissions as PermissionId[]) ?? [])
  }

  function onCancel() {
    if (dirty) setConfirmLeave(true)
    else leave()
  }

  function commit() {
    if (isNew) {
      createRole.mutate(
        { name: trimmedName, permissions: perms, branchOnly },
        {
          onSuccess: (role) => {
            toast(`${role.name} created`, 'success')
            navigate(rolePath(role.id))
          },
          onError: () => toast('Could not create the role.', 'error'),
        },
      )
      return
    }
    updateRole.mutate(
      { name: editableDetails ? trimmedName : existing!.name, permissions: perms, branchOnly },
      {
        onSuccess: () => {
          toast(`${existing!.name} updated`, 'success')
          navigate(rolePath(existing!.id))
        },
        onError: () => toast('Could not update the role.', 'error'),
      },
    )
  }

  function save() {
    if (editableDetails && nameError) {
      setNameTried(true)
      return
    }
    if (!isNew && members.length > 0 && (added.length > 0 || removed.length > 0)) {
      setConfirmUpdate(true)
      return
    }
    commit()
  }

  const saving = createRole.isPending || updateRole.isPending
  const title = isNew ? 'New role' : readOnly ? existing!.name : `Edit ${existing!.name}`
  const subtitle = isNew
    ? 'Custom role · No one assigned yet'
    : readOnly
      ? 'Built-in roles are view-only — create a custom role to change permissions.'
      : `Custom role · Used by ${peopleLabel(members.length)}`

  const headerActions = readOnly ? null : (
    <Row gap={2} align="center">
      <Button variant="secondary" onClick={onCancel} disabled={saving}>
        Cancel
      </Button>
      <Button variant="primary" onClick={save} loading={saving} disabled={!dirty}>
        {isNew ? 'Create role' : 'Save changes'}
      </Button>
    </Row>
  )

  return (
    <SettingsPage>
      <RolePageHeader
        title={title}
        subtitle={subtitle}
        actions={headerActions}
        badge={
          readOnly ? (
            <Badge variant="default">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Lock size={12} /> Can&apos;t be changed
              </span>
            </Badge>
          ) : existing?.kind === 'custom' ? (
            <Badge variant="brand">Custom</Badge>
          ) : null
        }
      />

      {editableDetails ? (
        <SettingsSection divider={false} title="Role details" description="The name staff see when you assign this role.">
          <FormField label="Role name" htmlFor="role-name" error={nameTried && nameError ? nameError : undefined}>
            <Input
              id="role-name"
              placeholder="e.g. Supervisor"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          {isNew ? (
            <FormField label="Start from" htmlFor="role-start-from" hint="Copy a built-in role's permissions, then tweak">
              <Select id="role-start-from" value={startFrom} onChange={(e) => onStartFrom(e.target.value)}>
                <option value="blank">Blank — no permissions turned on</option>
                {copySources.map((r) => (
                  <option key={r.id} value={r.id}>
                    Copy of {r.name} ({r.permissions.length} of {TOTAL_PERMISSIONS})
                  </option>
                ))}
              </Select>
            </FormField>
          ) : null}
          <FormField label="Description" htmlFor="role-description" hint="Optional. Shown when you assign this role.">
            <Textarea
              id="role-description"
              rows={2}
              placeholder="What this role is for."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </FormField>
        </SettingsSection>
      ) : null}

      <SettingsSection
        title="Access"
        description={`${perms.length} of ${TOTAL_PERMISSIONS} permissions turned on. Used by ${peopleLabel(members.length)}.`}
        stacked
      >
        <ToggleTile
          icon={<Globe size={18} />}
          title="Full access"
          description="Turn on to give this role every permission below"
          checked={fullAccess}
          disabled={readOnly}
          onCheckedChange={(v) => setPerms(v ? [...ALL_PERMISSIONS] : [])}
        />
        <PermissionTables value={perms} onChange={readOnly ? undefined : setPerms} readOnly={readOnly} />
        <ToggleTile
          icon={<Store size={18} />}
          title="Only their branches"
          description="Limit this role to orders, tables and calls in the branches each person is assigned to"
          checked={branchOnly}
          disabled={readOnly}
          onCheckedChange={setBranchOnly}
        />
      </SettingsSection>

      {readOnly ? <FormActions onCancel={leave} onSave={leave} saveLabel="Back to role" /> : null}

      <ConfirmDialog
        open={confirmLeave}
        title="Discard your changes?"
        description="You have unsaved changes to this role. Leaving now loses them."
        confirmLabel="Discard changes"
        cancelLabel="Keep editing"
        danger
        onConfirm={() => {
          setConfirmLeave(false)
          leave()
        }}
        onCancel={() => setConfirmLeave(false)}
      />

      <ConfirmDialog
        open={confirmUpdate}
        title={`Update ${peopleLabel(members.length)}?`}
        description={`This changes what ${members.length === 1 ? 'this person' : 'these people'} can do straight away${
          removed.length ? ` — removing ${removed.map((p) => PERMISSION_NAME[p]).join(', ')}` : ''
        }.`}
        confirmLabel="Update role"
        loading={saving}
        onConfirm={() => {
          setConfirmUpdate(false)
          commit()
        }}
        onCancel={() => setConfirmUpdate(false)}
      />
    </SettingsPage>
  )
}
