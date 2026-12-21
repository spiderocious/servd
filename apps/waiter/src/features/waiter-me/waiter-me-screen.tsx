import { useMemo, useState } from 'react'
import {
  Avatar,
  Badge,
  Box,
  Button,
  Center,
  ErrorState,
  ListRow,
  Modal,
  Row,
  SegmentedControl,
  Select,
  Skeleton,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { useAuth } from '@servd/api'
import { WaiterShell } from '../../app/shell/waiter-shell'
import { useTheme } from '../../app/theme/theme-provider'
import {
  useBranchId,
  useCalls,
  useFloor,
  useOrders,
  useRoster,
  useShiftActions,
  useShiftQuery,
} from '../../data/use-waiter'
import type { CallView, OrderView, RosterEntryView } from '../../data/types'
import { useNow } from '../parts/use-now'

const ME = 'usr_me'

/** Time-of-day like "11:30 pm". */
function timeOfDay(ms: number): string {
  return new Date(ms)
    .toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true })
    .toLowerCase()
}

interface OpenWorkRow {
  key: string
  text: string
}
function openWorkRows(calls: CallView[], orders: OrderView[]): OpenWorkRow[] {
  const mine = calls
    .filter((c) => c.status === 'accepted')
    .map((c) => ({ key: `call-${c.id}`, text: `${c.reasonLabel ?? 'Call'} · you're on it` }))
  const ready = orders
    .filter((o) => o.status === 'ready')
    .map((o) => ({ key: `order-${o.id}`, text: `Order ${o.ref} · ready at the pass` }))
  return [...mine, ...ready]
}

/**
 * @figma-screen Waiter · Me · Profile & shift
 * @figma-node   2239:1324 (mobile) / 2248:1673 (web); break 2239:1582; on-break 2239:2074;
 *               end-shift 2239:2289; shift-ended 2239:2540
 * @route /waiter/me
 *
 * Profile + taking-calls/on-break toggle + shift stats + areas + settings + end-shift hand-over.
 * Ported from the old `waiter-me-screen.tsx`: GET shift/calls/orders/roster/floor, POST shift
 * start/break/resume/end. Ending with a hand-over also reassigns the waiter's open tables.
 */
export function WaiterMeScreen() {
  const { toast } = useToast()
  const auth = useAuth()
  const { theme, toggleTheme } = useTheme()
  const branchId = useBranchId()
  const shiftQ = useShiftQuery()
  const callsQ = useCalls(branchId)
  const ordersQ = useOrders(branchId)
  const rosterQ = useRoster(branchId)
  const floorQ = useFloor(branchId)
  const actions = useShiftActions()

  const [soundOn, setSoundOn] = useState(true)
  const [breakOpen, setBreakOpen] = useState(false)
  const [endOpen, setEndOpen] = useState(false)
  const [endedAt, setEndedAt] = useState<number | null>(null)

  const shift = shiftQ.data?.current ?? null
  const status = shift?.state ?? 'off'
  const calls = callsQ.data ?? []
  const orders = ordersQ.data ?? []
  const roster = rosterQ.data ?? []
  const colleagues = roster.filter((r) => r.userId !== ME)
  const myOpenSessions = (floorQ.data ?? []).filter((f) => f.ownerUserId === ME).map((f) => f.sessionId)

  // The signed-in waiter's real name, so the profile avatar/initials match the top-bar avatar
  // (both now derive from the auth session). Falls back to a neutral placeholder only while the
  // session restore is still in flight — never shows a stray "Y" from a hardcoded 'You'.
  const name = auth.user?.name?.trim() || 'You'
  // Real logout: end the session so the auth guard hands off to the accounts front door for a fresh
  // sign-in (W-10 — "Log out" used to only navigate to the PIN lock while keeping the session alive,
  // which stranded the device as locked-but-authed). "Lock this device" (keep session, PIN re-lock)
  // is a separate action tracked in waiter-first-login-spec.md.
  const logout = () => {
    auth.logout()
  }

  const doneCalls = calls.filter((c) => c.status === 'done')
  const responded = calls.filter((c) => c.responseSeconds !== null)
  const avgSec = responded.length === 0 ? null : Math.round(responded.reduce((s, c) => s + (c.responseSeconds ?? 0), 0) / responded.length)
  const avgLabel = avgSec === null ? '—' : `${Math.floor(avgSec / 60)}m ${avgSec % 60}s`
  const servedOrders = orders.filter((o) => o.status === 'served').length

  const shiftStats = useMemo(
    () => [
      { value: String(doneCalls.length), label: 'Calls answered' },
      { value: avgLabel, label: 'Avg response' },
      { value: String(servedOrders), label: 'Orders served' },
    ],
    [doneCalls.length, avgLabel, servedOrders],
  )

  function startShift() {
    if (!branchId) return
    actions.start.mutate(
      { branchId },
      { onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not start your shift.', 'error') },
    )
  }
  function endBreak() {
    actions.endBreak.mutate(undefined, {
      onSuccess: () => toast('Welcome back. Calls are coming to you again.', 'success'),
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not resume.', 'error'),
    })
  }
  function startBreak(coverUserId: string | null, minutes: number | null) {
    actions.startBreak.mutate(
      { coverUserId, minutes },
      {
        onSuccess: () => {
          setBreakOpen(false)
          toast('Break started.', 'success')
        },
        onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not start your break.', 'error'),
      },
    )
  }
  function endShift(handoverUserId: string | null) {
    actions.endShift.mutate(handoverUserId, {
      onSuccess: () => {
        setEndedAt(Date.now())
        setEndOpen(false)
      },
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not end your shift.', 'error'),
    })
  }

  // Gate on the shift query (the screen's primary read) BEFORE the status branches — otherwise a
  // failed/slow shift load falls through to "You're not on shift yet", telling a waiter who IS on
  // shift that they aren't (the blank-shell lie this sprint exists to kill).
  if (shiftQ.status === 'error') {
    return (
      <WaiterShell>
        <ErrorState
          onRetry={() => shiftQ.refetch()}
          message="Couldn't load your shift. Check your connection and try again."
        />
      </WaiterShell>
    )
  }
  if (shiftQ.status === 'pending' && endedAt === null) {
    return (
      <WaiterShell>
        <Center style={{ minHeight: 320 }}>
          <Stack gap={4} align="center" style={{ width: '100%', maxWidth: 420 }}>
            <Skeleton height={64} width={64} rounded="full" />
            <Skeleton height={20} width={180} />
            <Skeleton height={120} width="100%" rounded="md" />
          </Stack>
        </Center>
      </WaiterShell>
    )
  }

  // ── Shift ended ──
  if (status === 'off' && endedAt !== null) {
    return (
      <WaiterShell>
        <Stack gap={4} align="center" style={{ maxWidth: 520, marginInline: 'auto', paddingTop: 24, textAlign: 'center' }}>
          <Badge variant="positive" size="md">
            Shift ended
          </Badge>
          <Text size="xl" weight="semibold">
            Shift ended. Nice work.
          </Text>
          <Text size="sm" tone="text-muted">
            Ended at {timeOfDay(endedAt)}
          </Text>
          <ShiftStatsCard title="Tonight" stats={shiftStats} />
          <Row gap={2}>
            <Button variant="secondary" size="md" onClick={() => toast('You’ll stay signed in on this device', 'info')}>
              Stay signed in
            </Button>
            <Button variant="primary" size="md" onClick={logout}>
              Log out of this device
            </Button>
          </Row>
        </Stack>
      </WaiterShell>
    )
  }

  // ── Not on shift yet ──
  if (status !== 'on' && status !== 'break') {
    return (
      <WaiterShell>
        <Stack gap={4} align="center" style={{ maxWidth: 420, marginInline: 'auto', paddingTop: 40, textAlign: 'center' }}>
          <Avatar name={name} size="lg" tone="green" />
          <Text size="sm" tone="text-muted">
            You&rsquo;re not on shift yet.
          </Text>
          <Button variant="primary" size="md" loading={actions.start.isPending} onClick={startShift}>
            Start your shift
          </Button>
        </Stack>
      </WaiterShell>
    )
  }

  const onBreak = status === 'break'
  const settings = (
    <Stack gap={3}>
      <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
        <Stack>
          <ListRow
            title="Notifications"
            value={<Text size="body-sm" tone="text-muted">{soundOn ? 'Sound on' : 'Sound off'}</Text>}
            onClick={() => {
              toast(soundOn ? 'Call sounds off. You’ll still feel a buzz.' : 'Call sounds on', 'info')
              setSoundOn((s) => !s)
            }}
          />
          <ListRow
            title="Appearance"
            value={<Text size="body-sm" tone="text-muted">{theme === 'dark' ? 'Dark' : 'Light'}</Text>}
            onClick={toggleTheme}
          />
          <ListRow title="Branch" onClick={() => toast('Your branch is set by your manager.', 'info')} />
          <ListRow title="Help & report a problem" onClick={() => toast('Help centre coming soon', 'info')} />
          <ListRow
            title="End shift"
            value={<Text size="body-sm" tone="text-danger">End</Text>}
            onClick={() => setEndOpen(true)}
          />
        </Stack>
      </Box>
      <Button variant="ghost" size="sm" onClick={logout}>
        Log out
      </Button>
    </Stack>
  )

  return (
    <WaiterShell>
      <Stack gap={5}>
        <Row gap={3} align="center">
          <Avatar name={name} size="lg" tone="green" />
          <Stack gap={1}>
            <Text size="xl" weight="semibold">
              {name}
            </Text>
            <Text size="body-sm" tone="text-muted">
              Waiter
            </Text>
          </Stack>
        </Row>

        <SegmentedControl
          label="Your status"
          fill
          value={onBreak ? 'break' : 'calls'}
          options={[
            { value: 'calls', label: 'Taking calls' },
            { value: 'break', label: 'On break' },
          ]}
          onChange={(v) => {
            if (v === 'break' && !onBreak) setBreakOpen(true)
            if (v === 'calls' && onBreak) endBreak()
          }}
        />

        {onBreak ? (
          <BreakPanel
            startedAtMs={shift?.breakStartedAt ? new Date(shift.breakStartedAt).getTime() : Date.now()}
            minutes={shift?.breakMinutes ?? null}
            onBack={endBreak}
          />
        ) : (
          <>
            <ShiftStatsCard title="This shift" stats={shiftStats} />
            <Areas areas={shift?.areasTonight ?? []} />
          </>
        )}

        {settings}
      </Stack>

      <BreakDialog open={breakOpen} onClose={() => setBreakOpen(false)} onStart={startBreak} colleagues={colleagues} />
      <EndShiftDialog
        open={endOpen}
        onClose={() => setEndOpen(false)}
        onEnd={endShift}
        openWork={openWorkRows(calls, orders)}
        colleagues={colleagues}
        openTableCount={myOpenSessions.length}
      />
    </WaiterShell>
  )
}

function ShiftStatsCard({ title, stats }: Readonly<{ title: string; stats: { value: string; label: string }[] }>) {
  return (
    <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden', width: '100%' }}>
      <Box px={4} py={3}>
        <Text size="body-sm" weight="semibold">
          {title}
        </Text>
      </Box>
      <Row gap={0 as never} align="stretch">
        {stats.map((s) => (
          <Box key={s.label} px={4} py={3} style={{ flex: 1, minWidth: 0 }}>
            <Stack gap={1}>
              <Text size="lg" weight="semibold" truncate>
                {s.value}
              </Text>
              <Text size="xs" tone="text-muted" truncate>
                {s.label}
              </Text>
            </Stack>
          </Box>
        ))}
      </Row>
    </Box>
  )
}

function Areas({ areas }: Readonly<{ areas: string[] }>) {
  return (
    <Stack gap={2}>
      <Text size="body-sm" weight="semibold">
        Your areas tonight
      </Text>
      {areas.length === 0 ? (
        <Text size="body-sm" tone="text-muted">
          No areas set for tonight.
        </Text>
      ) : (
        <Row gap={2}>
          {areas.map((a) => (
            <Badge key={a} variant="default" size="md">
              {a}
            </Badge>
          ))}
        </Row>
      )}
    </Stack>
  )
}

function BreakPanel({
  startedAtMs,
  minutes,
  onBack,
}: Readonly<{ startedAtMs: number; minutes: number | null; onBack: () => void }>) {
  const now = useNow(1000)
  const elapsed = Math.max(0, Math.floor((now - startedAtMs) / 1000))
  const mm = Math.floor(elapsed / 60)
  const ss = String(elapsed % 60).padStart(2, '0')
  const remaining = minutes != null ? Math.max(0, minutes * 60 - elapsed) : null
  const overtime = remaining === 0
  return (
    <Stack gap={3}>
      <Box border="border" radius="card" bg="warning-bg" px={4} py={5}>
        <Stack gap={1} align="center">
          <Text size="body-sm" weight="semibold" tone="text-danger">
            On break
          </Text>
          <Text size="xl" weight="semibold" tone="text-danger">
            {mm}:{ss}
          </Text>
          <Text size="body-sm" tone="text-danger">
            {remaining !== null
              ? overtime
                ? 'Planned break is up'
                : `${Math.ceil(remaining / 60)} min left of your break`
              : 'on break'}
          </Text>
        </Stack>
      </Box>
      <Button variant="primary" size="md" fullWidth onClick={onBack}>
        I&rsquo;m back, take calls
      </Button>
    </Stack>
  )
}

const BREAK_MINUTE_OPTIONS = [10, 15, 30]

function BreakDialog({
  open,
  onClose,
  onStart,
  colleagues,
}: Readonly<{
  open: boolean
  onClose: () => void
  onStart: (coverUserId: string | null, minutes: number | null) => void
  colleagues: RosterEntryView[]
}>) {
  const [coverUserId, setCoverUserId] = useState('')
  const [minutes, setMinutes] = useState<number | null>(15)
  return (
    <Modal open={open} onClose={onClose} title="Take a break">
      <Stack gap={4}>
        <Text size="body-sm" tone="text-muted">
          New calls from your tables go to the floor while you&rsquo;re away. Your open orders stay with you.
        </Text>
        <Stack gap={2}>
          <Text size="body-sm" weight="medium">
            How long?
          </Text>
          <Row gap={2}>
            {BREAK_MINUTE_OPTIONS.map((m) => (
              <Button key={m} variant={minutes === m ? 'primary' : 'secondary'} size="sm" fullWidth onClick={() => setMinutes(m)}>
                {m} min
              </Button>
            ))}
            <Button variant={minutes === null ? 'primary' : 'secondary'} size="sm" fullWidth onClick={() => setMinutes(null)}>
              Open-ended
            </Button>
          </Row>
        </Stack>
        <Stack gap={2}>
          <Text size="body-sm" weight="medium">
            Who&rsquo;s covering?
          </Text>
          {colleagues.length === 0 ? (
            <Box bg="page" radius="input" px={4} py={3}>
              <Text size="body-sm" tone="text-muted">
                No one else is on shift right now — your manager will see you&rsquo;re on break.
              </Text>
            </Box>
          ) : (
            <Select value={coverUserId} onChange={(e) => setCoverUserId(e.target.value)}>
              <option value="">No one in particular</option>
              {colleagues.map((c) => (
                <option key={c.userId} value={c.userId}>
                  {c.name}
                </option>
              ))}
            </Select>
          )}
        </Stack>
        <Row gap={2} justify="end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={() => onStart(coverUserId || null, minutes)}>
            Start break
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}

function EndShiftDialog({
  open,
  onClose,
  onEnd,
  openWork,
  colleagues,
  openTableCount,
}: Readonly<{
  open: boolean
  onClose: () => void
  onEnd: (handoverUserId: string | null) => void
  openWork: OpenWorkRow[]
  colleagues: RosterEntryView[]
  openTableCount: number
}>) {
  const [handoverUserId, setHandoverUserId] = useState('')
  return (
    <Modal open={open} onClose={onClose} title="End your shift">
      <Stack gap={4}>
        <Text size="body-sm" tone="text-muted">
          You still have open work. Make sure a colleague or your manager knows before you go.
        </Text>
        {openWork.length === 0 ? (
          <Text size="body-sm" tone="text-muted">
            No open work right now.
          </Text>
        ) : (
          <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
            <Stack>
              {openWork.map((w) => (
                <Box key={w.key} px={4} py={3}>
                  <Text size="body-sm" truncate>
                    {w.text}
                  </Text>
                </Box>
              ))}
            </Stack>
          </Box>
        )}
        <Stack gap={2}>
          <Text size="body-sm" weight="medium">
            Hand over to
          </Text>
          {colleagues.length === 0 ? (
            <Box bg="page" radius="input" px={4} py={3}>
              <Text size="body-sm" tone="text-muted">
                No one else is on shift right now — tell your manager before you go.
              </Text>
            </Box>
          ) : (
            <>
              <Select value={handoverUserId} onChange={(e) => setHandoverUserId(e.target.value)}>
                <option value="">Don&rsquo;t hand over</option>
                {colleagues.map((c) => (
                  <option key={c.userId} value={c.userId}>
                    {c.name}
                  </option>
                ))}
              </Select>
              {openTableCount > 0 && (
                <Text size="xs" tone="text-muted">
                  Picking someone moves your {openTableCount} open table{openTableCount === 1 ? '' : 's'} to them.
                </Text>
              )}
            </>
          )}
        </Stack>
        <Row gap={2} justify="end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={() => onEnd(handoverUserId || null)}>
            End shift
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
