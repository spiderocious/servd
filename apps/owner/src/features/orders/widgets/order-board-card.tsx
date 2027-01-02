import type { ReactNode } from 'react'
import { formatMoney } from '@servd/core'
import { Allow } from '@servd/cosmos'
import { Box, Button, Divider, Flex, Row, Spacer, Stack, Text } from '@servd/ui'
import { Play, Check, CheckCircle2, Timer, Clock, DiningTable } from '@icons'
import type { OrderView } from '../types/orders'
import { OrderLines } from './order-lines'
import { formatCountdown } from '../helpers/format-countdown'
import { useNow } from '../utils/use-now'

/* ── Time helpers ─────────────────────────────────────────────────────────────────────────────── */

const clock = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
const minsBetween = (a: string, bMs: number) =>
  Math.max(0, Math.floor((bMs - new Date(a).getTime()) / 60_000))
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const agoLabel = (t: string, now: number) => {
  const m = minsBetween(t, now)
  return m === 0 ? 'just now' : `${plural(m, 'min')} ago`
}
const countLabel = (o: OrderView) =>
  `${plural(o.lines.reduce((s, l) => s + l.qty, 0), 'item')} · ${plural(o.lines.length, 'plate')}`

/* ── Inline-styled chips (dynamic tones; Tailwind classes aren't allowed in screens) ─────────────── */

const CHIP_TONES = {
  purple: { bg: '#ece6fb', fg: '#5b3fb0' },
  amber: { bg: '#fcebcf', fg: '#8a5a06' },
  red: { bg: '#fbe1ec', fg: 'var(--color-text-danger)' },
  blue: { bg: '#dce6fb', fg: '#1e3a8a' },
  green: { bg: '#ddf3e4', fg: '#1b6b3a' },
} as const

function Chip({
  tone,
  icon,
  children,
}: Readonly<{ tone: keyof typeof CHIP_TONES; icon?: ReactNode; children: ReactNode }>) {
  const t = CHIP_TONES[tone]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        flexShrink: 0,
        borderRadius: 99,
        padding: '4px 10px',
        fontSize: 11,
        fontWeight: 600,
        lineHeight: '14px',
        whiteSpace: 'nowrap',
        background: t.bg,
        color: t.fg,
      }}
    >
      {icon}
      {children}
    </span>
  )
}

/**
 * The order board card — a richer card than the shared `OrderCard`: it carries a stage-dependent
 * status pill, an over-time alert, the itemized lines, and up to three stage actions plus a
 * "Collect cash" action. A separate app-local component (not an expansion of `@servd/ui` OrderCard,
 * which offers only primary+secondary) per the shared-vs-separate rule. Ports `OrderCard`
 * (owner-orders-screen.tsx). Dynamic tone chips use inline `style`.
 */
export function OrderBoardCard({
  order,
  tableLabel,
  tableSerial,
  now,
  busy,
  onStart,
  onMarkReady,
  onMarkServed,
  onAddTime,
  onVoid,
  onView,
  onCollectCash,
}: Readonly<{
  order: OrderView
  tableLabel: string
  /** Short number for the TABLE tile (see `tableSerial`) — never the table's name. */
  tableSerial: string
  now: number
  busy: boolean
  onStart: () => void
  onMarkReady: () => void
  onMarkServed: () => void
  onAddTime: () => void
  onVoid: () => void
  onView: () => void
  onCollectCash: () => void
}>) {
  // Preparing orders run a live mm:ss countdown (C-02), so they tick once a second on their own clock;
  // every other stage keeps using the screen's coarse 15s `now`.
  const preparing = order.status === 'preparing'
  const liveNow = useNow(preparing)
  const startMs = new Date(order.startedAt ?? order.placedAt).getTime()
  const leftMs = startMs + order.prepTargetMinutes * 60_000 - liveNow
  const overTime = preparing && leftMs <= 0
  const overBy = overTime ? Math.max(1, Math.floor(-leftMs / 60_000)) : 0

  let meta = ''
  let status: ReactNode = null
  if (order.status === 'incoming') {
    meta = `Placed ${clock(order.placedAt)} · ${agoLabel(order.placedAt, now)} · ${countLabel(order)}`
    status = <Chip tone="purple">New order</Chip>
  } else if (order.status === 'preparing') {
    meta = `Started ${clock(order.startedAt ?? order.placedAt)} · ${agoLabel(order.startedAt ?? order.placedAt, now)} · ${countLabel(order)}`
    status = overTime ? (
      <Chip tone="red">Paused · {plural(overBy, 'min')} over</Chip>
    ) : (
      <Chip tone="amber" icon={<Timer size={14} />}>
        <span aria-label={`${formatCountdown(leftMs)} left`} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {formatCountdown(leftMs)}
        </span>
      </Chip>
    )
  } else if (order.status === 'ready') {
    meta = `Ready ${clock(order.readyAt ?? order.placedAt)} · waiting ${plural(minsBetween(order.readyAt ?? order.placedAt, now), 'min')} · ${countLabel(order)}`
    status = <Chip tone="blue">Ready to serve</Chip>
  } else {
    meta = `Placed ${clock(order.placedAt)} · Served ${clock(order.servedAt ?? order.placedAt)} · took ${plural(minsBetween(order.placedAt, new Date(order.servedAt ?? order.placedAt).getTime()), 'min')}`
    status = <Chip tone="green">Served {clock(order.servedAt ?? order.placedAt)}</Chip>
  }

  const showActions = order.status !== 'served' || order.paymentState !== 'paid'

  return (
    <Box
      as="article"
      aria-label={`${tableLabel}, ${order.ref}`}
      bg="panel"
      radius="card"
      p={6}
      style={overTime ? { border: '1.5px solid var(--color-text-danger)' } : undefined}
      border={overTime ? undefined : 'border'}
    >
      <Stack gap={5}>
        {/* Header */}
        <Row gap={4} align="start">
          <span
            aria-hidden="true"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              width: 52,
              height: 52,
              borderRadius: 12,
              background: '#dce6fb',
              color: 'var(--color-brand)',
              lineHeight: 1.2,
            }}
          >
            <DiningTable size={14} />
            <span style={{ fontSize: 16, fontWeight: 500 }}>{tableSerial}</span>
          </span>
          <Stack gap={1}>
            {/* Identity line wraps on narrow widths so the payment chip drops under the name+ref
                instead of pushing the row past the card edge. */}
            <Flex direction="row" gap={2} align="center" wrap>
              <Text weight="medium">{tableLabel}</Text>
              {order.guestName && <Text weight="medium">{order.guestName}</Text>}
              <Text size="sm" tone="text-muted">
                {order.ref}
              </Text>
              <Chip tone={order.paymentState === 'paid' ? 'green' : 'amber'}>
                {order.paymentState === 'paid' ? 'Paid' : 'Unpaid'}
              </Chip>
            </Flex>
            <Text size="sm" tone="text-muted">
              {meta}
            </Text>
          </Stack>
          <Spacer grow />
          <Stack gap={2} align="end" style={{ flexShrink: 0 }}>
            <Text weight="medium">{formatMoney(order.total)}</Text>
            {status}
          </Stack>
        </Row>

        <Divider />

        {/* Items */}
        <OrderLines order={order} />

        {/* Over-time prompt */}
        {overTime ? (
          <Box bg="negative-bg" radius="input" p={4} role="alert">
            <Stack gap={1}>
              <Text size="sm">
                This order has passed its {order.prepTargetMinutes} min prep time
              </Text>
              <Text size="sm" tone="text-muted">
                The timer is paused. Add more time, or mark it ready if it’s done.
              </Text>
            </Stack>
          </Box>
        ) : null}

        {/* Actions — wrap onto multiple lines on narrow (phone) widths so no action is clipped; on
            desktop they fit on one line so wrap is a no-op (layout-only, all actions preserved). */}
        {showActions ? (
          <Flex direction="row" gap={2} align="center" wrap>
            {order.status === 'incoming' ? (
              <>
                <Allow perm="ticket.start"><Button variant="primary" size="sm" leftIcon={<Play size={16} />} onClick={onStart} loading={busy}>
                  Start preparing
                </Button></Allow>
                <Button variant="secondary" size="sm" onClick={onView} disabled={busy}>
                  View order
                </Button>
                <Allow perm="order.cancel"><Button variant="danger" size="sm" onClick={onVoid} disabled={busy}>
                  Cancel order
                </Button></Allow>
              </>
            ) : null}
            {order.status === 'preparing' ? (
              <>
                <Allow perm="ticket.ready"><Button variant="primary" size="sm" leftIcon={<CheckCircle2 size={16} />} onClick={onMarkReady} loading={busy}>
                  Mark as ready
                </Button></Allow>
                <Allow perm="order.bump-prep"><Button variant="secondary" size="sm" leftIcon={<Clock size={16} />} onClick={onAddTime} disabled={busy}>
                  Add 5 mins
                </Button></Allow>
                <Allow perm="order.cancel"><Button variant="danger" size="sm" onClick={onVoid} disabled={busy}>
                  Cancel order
                </Button></Allow>
              </>
            ) : null}
            {order.status === 'ready' ? (
              <>
                <Allow perm="order.serve"><Button variant="primary" size="sm" leftIcon={<Check size={16} />} onClick={onMarkServed} loading={busy}>
                  Mark as served
                </Button></Allow>
                <Button variant="secondary" size="sm" onClick={onView} disabled={busy}>
                  View order
                </Button>
              </>
            ) : null}
            {order.paymentState !== 'paid' ? (
              <Allow perm="payment.cash.record"><Button variant="secondary" size="sm" onClick={onCollectCash} disabled={busy}>
                Collect cash
              </Button></Allow>
            ) : null}
          </Flex>
        ) : null}
      </Stack>
    </Box>
  )
}
