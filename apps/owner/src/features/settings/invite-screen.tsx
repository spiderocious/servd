import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Box,
  Button,
  Checkbox,
  Divider,
  ErrorState,
  FormField,
  Grid,
  Input,
  Row,
  Select,
  Spacer,
  Spinner,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { ArrowLeft, ChevronDown, Copy, RefreshCw } from '@icons'
import { useCreateStaff, useTeam } from './api/use-team'
import { type PermissionId, roleDescription } from './parts/permission-catalogue'
import { SettingsPage } from './widgets/settings-chrome'

/** A short, grouped permission preview shown while inviting one person (read-only — permissions are
 * per-role, not per-person). */
const PREVIEW_GROUPS: { name: string; items: { id: PermissionId; label: string }[] }[] = [
  {
    name: 'Orders',
    items: [
      { id: 'take-orders', label: 'Take orders for tables' },
      { id: 'mark-served', label: 'Mark orders as served' },
      { id: 'cancel-orders', label: 'Cancel orders' },
    ],
  },
  {
    name: 'Payments',
    items: [
      { id: 'collect-payments', label: 'Collect cash at the table' },
      { id: 'issue-refunds', label: 'Issue refunds' },
    ],
  },
  {
    name: 'Menus and reports',
    items: [
      { id: 'sold-out', label: 'Mark dishes sold out' },
      { id: 'edit-menus', label: 'Edit menus and prices' },
      { id: 'view-reports', label: 'View reports' },
    ],
  },
]

const HINTS: Record<string, string> = {
  Manager: 'Managers can run every part of the restaurant except billing and payouts',
  Cashier: 'Cashiers can take payments, print bills and issue small refunds',
  Kitchen: 'Kitchen staff see tickets on the kitchen screen and mark dishes sold out',
  Waiter: 'Waiters can take orders for tables and see when food is ready',
}

const newPasscode = () => String(Math.floor(1000 + Math.random() * 9000))

export function InviteScreen() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { roles, isLoading, isError, refetch } = useTeam()
  const createStaff = useCreateStaff()
  const assignable = roles.filter((r) => r.kind !== 'owner')

  const [roleId, setRoleId] = useState<string | null>(null)
  const role = roles.find((r) => r.id === roleId) ?? assignable[0] ?? null
  const activePerms = new Set(role?.permissions ?? [])
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [passcode, setPasscode] = useState(newPasscode)
  const [usePasscode, setUsePasscode] = useState(false)
  const [tried, setTried] = useState(false)

  const emailOk = /^\S+@\S+\.\S+$/.test(email.trim())
  const nameOk = first.trim().length > 0
  const valid = nameOk && emailOk && role != null
  const back = () => navigate(ROUTES.OWNER.SETTINGS_STAFF.absPath)

  function send() {
    setTried(true)
    if (!valid || !role) return
    const name = `${first.trim()} ${last.trim()}`.trim()
    createStaff.mutate(
      {
        name,
        email: email.trim(),
        phone: phone.trim() || undefined,
        roleId: role.id,
        pin: usePasscode ? passcode : undefined,
      },
      {
        onSuccess: () => {
          toast(`Invite sent to ${name}`, 'success')
          back()
        },
        onError: () => toast('Could not send the invite.', 'error'),
      },
    )
  }

  if (isError) {
    return (
      <SettingsPage>
        <ErrorState onRetry={refetch} message="Couldn't load your team. Check your connection and try again." />
      </SettingsPage>
    )
  }

  if (isLoading) {
    return (
      <SettingsPage>
        <Box py={8}>
          <Spinner size="lg" />
        </Box>
      </SettingsPage>
    )
  }

  return (
    <SettingsPage>
      <Stack gap={6} style={{ maxWidth: 560, marginInline: 'auto', width: '100%' }}>
        <Row gap={3} align="center">
          <Button variant="ghost" leftIcon={<ArrowLeft size={16} />} onClick={back}>
            Staff
          </Button>
          <Spacer grow />
          <Button variant="primary" onClick={send} loading={createStaff.isPending}>
            Send invite
          </Button>
        </Row>

        <Text as="h1" size="2xl" weight="medium">
          Invite staff member
        </Text>

        <FormField
          label="Role"
          htmlFor="inv-role"
          hint={role ? (HINTS[role.name] ?? roleDescription(role) ?? undefined) : undefined}
        >
          <Select id="inv-role" value={role?.id ?? ''} onChange={(e) => setRoleId(e.target.value)}>
            {assignable.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </Select>
        </FormField>

        <Divider />

        <Stack gap={4}>
          <Text as="h2" size="lg" weight="medium">
            Staff details
          </Text>
          <Text size="sm" tone="text-muted">
            Staff sign in with a one-time code sent to their email, so an email address is required
            for everyone.
          </Text>
          <Row gap={3} style={{ flexWrap: 'wrap' }}>
            <FormField label="First name" htmlFor="inv-first" error={tried && !nameOk ? 'Enter their first name' : undefined}>
              <Input id="inv-first" autoFocus value={first} onChange={(e) => setFirst(e.target.value)} />
            </FormField>
            <FormField label="Last name" htmlFor="inv-last">
              <Input id="inv-last" value={last} onChange={(e) => setLast(e.target.value)} />
            </FormField>
          </Row>
          <Row gap={3} style={{ flexWrap: 'wrap' }}>
            <FormField
              label="Email address"
              htmlFor="inv-email"
              error={tried && nameOk && !emailOk ? 'Enter a valid email address' : undefined}
            >
              <Input id="inv-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormField>
            <FormField label="Phone number" htmlFor="inv-phone">
              <Input id="inv-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </FormField>
          </Row>
        </Stack>

        <Divider />

        <Stack gap={4}>
          <Text as="h2" size="lg" weight="medium">
            Branches
          </Text>
          <Text size="sm" tone="text-muted">
            Choose where they can work. They&apos;ll only see orders from these branches.
          </Text>
          {/* FLAG-33: backend /owner/staff has no branch-scoping field yet; this is a visual-only
              branch picker to match Figma. Sample selection shown read-only. */}
          <Row align="stretch" style={{ gap: 0, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
            <Box bg="page" px={3} py={3} style={{ borderRight: '1px solid var(--color-border)', whiteSpace: 'nowrap' }}>
              <Text size="sm" tone="text-muted">Select branches</Text>
            </Box>
            <Row gap={2} align="center" style={{ flex: 1, paddingInline: 12 }}>
              <Text size="sm" style={{ flex: 1 }}>Lekki Phase 1, Victoria Island</Text>
              <ChevronDown size={16} />
            </Row>
          </Row>
        </Stack>

        <Divider />

        <Stack gap={4}>
          <Row align="center" gap={3}>
            <Text as="h2" size="lg" weight="medium" style={{ flex: 1 }}>
              Permissions
            </Text>
            <button
              type="button"
              onClick={() => setRoleId(role?.id ?? null)}
              style={{ color: 'var(--color-text-link)', fontSize: 14, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Reset to role
            </button>
          </Row>
          <Text size="sm" tone="text-muted">
            {role ? `Set by the ${role.name} role. ` : ''}Permissions are per-role, not per person — to
            give one person something different, create a custom role first.
          </Text>
          {/* Permission-group preview cards: 3-up on desktop, 2-up on tablet, stacked on phone
              (note-2 #9: reflow for tablets, not only mobile). */}
          <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={3}>
            {PREVIEW_GROUPS.map((g) => (
              <Box key={g.name} border="border" radius="card" bg="panel" p={4}>
                <Stack gap={3}>
                  <Text weight="medium">{g.name}</Text>
                  {g.items.map((it) => (
                    <Checkbox key={it.id} checked={activePerms.has(it.id)} disabled readOnly label={it.label} />
                  ))}
                </Stack>
              </Box>
            ))}
          </Grid>
        </Stack>

        <Divider />

        <Stack gap={3}>
          <Checkbox
            checked={usePasscode}
            onChange={(e) => setUsePasscode(e.target.checked)}
            label={
              <Stack>
                <Text>Also set a shared-device passcode</Text>
                <Text size="sm" tone="text-muted">
                  For signing in on a shared register or screen. Doesn&apos;t replace their email sign-in.
                </Text>
              </Stack>
            }
          />
          {usePasscode ? (
            <Box bg="page" radius="card" p={3}>
              <Row gap={2} align="center" style={{ flexWrap: 'wrap' }}>
                <Text size="2xl" weight="medium" style={{ letterSpacing: '0.3em' }}>
                  {passcode}
                </Text>
                <Spacer grow />
                <Button
                  variant="secondary"
                  leftIcon={<Copy size={16} />}
                  onClick={() => {
                    void navigator.clipboard?.writeText(passcode)
                    toast('Passcode copied', 'success')
                  }}
                >
                  Copy
                </Button>
                <Button variant="secondary" leftIcon={<RefreshCw size={16} />} onClick={() => setPasscode(newPasscode())}>
                  Regenerate
                </Button>
              </Row>
            </Box>
          ) : null}
        </Stack>
      </Stack>
    </SettingsPage>
  )
}
