import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ApiError, ROUTES, resolveError } from '@servd/core'
import { useCan } from '@servd/cosmos'
import { Box, Button, Checkbox, ErrorState, Row, Spinner, Stack, Text, Textarea, useToast } from '@servd/ui'
import { ArrowLeft, Lock } from '@icons'
import { useTeam, useUpdateStaff } from './api/use-team'
import { peopleLabel } from './parts/permission-catalogue'
import { PermissionTables } from './widgets/permission-tables'
import { FormActions, SettingsPage, SettingsSection, ToggleTile } from './widgets/settings-chrome'
import type { PermissionId } from './parts/permission-catalogue'

const sameSet = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x) => b.includes(x))

/**
 * One person's access: the roles they hold (they get everything in all of them), what has been added
 * for them alone, what has been taken away from them alone (a removal always wins), and whether their
 * access is paused, with the note they will see. Every control appears only if YOU may change it, and you
 * can only hand out what you hold yourself (the server enforces both).
 */
export function StaffAccessScreen() {
  const { staffId } = useParams()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { staff, roles, isLoading, isError, refetch } = useTeam()
  const update = useUpdateStaff()
  const person = staff.find((s) => s.id === staffId) ?? null

  const canRoles = useCan('team.staff.assign-role')
  const canOverride = useCan('team.staff.permission-override')
  const canRevoke = useCan('team.access.revoke')
  const canGrantAccess = useCan('team.access.grant')
  const canNote = useCan('team.access.set-note')

  const [roleIds, setRoleIds] = useState<string[]>([])
  const [extras, setExtras] = useState<PermissionId[]>([])
  const [removals, setRemovals] = useState<PermissionId[]>([])
  const [active, setActive] = useState(true)
  const [note, setNote] = useState('')
  const synced = useRef<string | null>(null)
  useEffect(() => {
    if (!person || synced.current === person.id) return
    synced.current = person.id
    setRoleIds(person.roleIds?.length ? person.roleIds : person.roleId ? [person.roleId] : [])
    setExtras((person.extras ?? []) as PermissionId[])
    setRemovals((person.removals ?? []) as PermissionId[])
    setActive(person.status !== 'disabled')
    setNote(person.statusNote ?? '')
  }, [person])

  const back = () => navigate(ROUTES.OWNER.SETTINGS_STAFF.absPath)
  if (isError) {
    return (
      <SettingsPage>
        <ErrorState onRetry={refetch} message="Couldn't load this person. Check your connection and try again." />
      </SettingsPage>
    )
  }
  if (!isLoading && !person) return <Navigate to={ROUTES.OWNER.SETTINGS_STAFF.absPath} replace />
  if (!person) {
    return (
      <SettingsPage>
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      </SettingsPage>
    )
  }

  const original = person.roleIds?.length ? person.roleIds : person.roleId ? [person.roleId] : []
  const dirty =
    !sameSet(roleIds, original) ||
    !sameSet(extras, person.extras ?? []) ||
    !sameSet(removals, person.removals ?? []) ||
    active !== (person.status !== 'disabled') ||
    note !== (person.statusNote ?? '')
  const assignable = roles.filter((r) => r.kind !== 'owner')

  function save() {
    if (!person) return
    const patch: Record<string, unknown> = {}
    if (canRoles && !sameSet(roleIds, original)) patch.roleIds = roleIds
    if (canOverride && !sameSet(extras, person.extras ?? [])) patch.extras = extras
    if (canOverride && !sameSet(removals, person.removals ?? [])) patch.removals = removals
    if ((active ? canGrantAccess : canRevoke) && active !== (person.status !== 'disabled')) patch.active = active
    if (canNote && note !== (person.statusNote ?? '')) patch.note = note
    update.mutate(
      { id: person.id, patch },
      {
        onSuccess: () => {
          toast(`${person.name}'s access saved. It applies the next time their session refreshes (a few minutes), or straight away if you paused them.`, 'success')
          back()
        },
        onError: (e) =>
          toast(e instanceof ApiError ? resolveError(e).message : 'Could not save their access.', 'error'),
      },
    )
  }

  return (
    <SettingsPage>
      <Stack gap={2}>
        <Row gap={2} align="center">
          <Button variant="secondary" onClick={back} aria-label="Back to staff">
            <ArrowLeft size={16} />
          </Button>
          <Text as="h1" size="2xl" weight="semibold">
            {person.name}
          </Text>
        </Row>
        <Text tone="text-muted">
          {person.email ?? 'No email'} · holds {peopleLabel(roleIds.length).replace('person', 'role').replace('people', 'roles')}
        </Text>
      </Stack>

      <SettingsSection
        title="Roles"
        description="They get everything in every role you tick. Edit a role and everyone who holds it changes with it."
        divider={false}
      >
        <Stack gap={2}>
          {assignable.map((r) => (
            <Row key={r.id} gap={3} align="center">
              <Checkbox
                checked={roleIds.includes(r.id)}
                disabled={!canRoles}
                aria-label={r.name}
                onChange={(e) => setRoleIds((cur) => (e.target.checked ? [...cur, r.id] : cur.filter((x) => x !== r.id)))}
              />
              <Text>{r.name}</Text>
            </Row>
          ))}
        </Stack>
      </SettingsSection>

      <SettingsSection
        title="Extra permissions"
        description="Added for this person only, on top of their roles. You can only add what you hold yourself."
        stacked
      >
        <PermissionTables value={extras} onChange={canOverride ? setExtras : undefined} readOnly={!canOverride} />
      </SettingsSection>

      <SettingsSection
        title="Taken away"
        description="Removed for this person only. A removal always wins, even over their roles."
        stacked
      >
        <PermissionTables value={removals} onChange={canOverride ? setRemovals : undefined} readOnly={!canOverride} />
      </SettingsSection>

      <SettingsSection title="Pause access" description="A paused person can't sign in and is signed out within seconds." stacked>
        <ToggleTile
          icon={<Lock size={18} />}
          title={active ? 'Access is on' : 'Access is paused'}
          description={active ? 'They can sign in and work.' : 'They see your note below when they try to sign in.'}
          checked={active}
          disabled={active ? !canRevoke : !canGrantAccess}
          onCheckedChange={setActive}
        />
        <Textarea
          value={note}
          disabled={!canNote}
          placeholder="Note they will see (optional)"
          onChange={(e) => setNote(e.target.value)}
          aria-label="Note shown to a paused person"
        />
      </SettingsSection>

      <FormActions onCancel={back} onSave={save} busy={update.isPending} disabled={!dirty} />
    </SettingsPage>
  )
}
