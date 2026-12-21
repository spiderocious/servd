import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { formatMoney } from '@servd/core'
import {
  Box,
  Button,
  ConfirmDialog,
  DatePicker,
  Divider,
  EmptyState,
  Modal,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  Stack,
  Tabs,
  Text,
  useBreakpoint,
  useToast,
} from '@servd/ui'
import { ClipboardList } from '@icons'
import { useTables } from '../tables/api/use-tables'
import {
  useActiveBranchId,
  useBumpPrep,
  useCollectCash,
  useOrders,
  useReadyTicket,
  useServeOrder,
  useStartTicket,
  useTickets,
  useVoidOrder,
} from './api/use-orders'
import { OrderBoardCard } from './widgets/order-board-card'
import { OrderLines } from './widgets/order-lines'
import type { OrderTab, OrderView } from './types/orders'

const TABS: { id: OrderTab; label: string }[] = [
  { id: 'incoming', label: 'Incoming' },
  { id: 'preparing', label: 'Preparing' },
  { id: 'ready', label: 'Ready' },
  { id: 'served', label: 'Served' },
]

/** Empty-state headline per tab (the short title above the supporting line in `EMPTY`). */
const EMPTY_TITLE: Record<OrderTab, string> = {
  incoming: 'No new orders',
  preparing: 'Nothing being prepared',
  ready: 'Nothing ready to serve',
  served: 'Nothing served yet',
}

const EMPTY: Record<OrderTab, string> = {
  incoming: 'No new orders right now. They’ll show up here as guests order.',
  preparing: 'Nothing in the kitchen. Start preparing an incoming order to see it here.',
  ready: 'No orders waiting to be served.',
  served: 'No orders served yet today.',
}

const clock = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
const countLabel = (o: OrderView) => {
  const items = o.lines.reduce((s, l) => s + l.qty, 0)
  return `${items} item${items === 1 ? '' : 's'} · ${o.lines.length} plate${o.lines.length === 1 ? '' : 's'}`
}

/**
 * @figma-screen Owner · Orders
 * @figma-node   181:7275
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=181-7275
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/orders
 *
 * The live order board: four journey tabs (incoming → preparing → ready → served) with counts, each
 * order as a stage-aware `OrderBoardCard`. The board polls so new orders / kitchen bumps appear
 * (the real screen also listens on SSE; the poll is the fallback and the only driver in mock mode).
 * Actions move an order through its lifecycle (start / ready / serve / add-time / cash / void); the
 * server owns the transition and the board refetches, so a rejected action can't leave a stale card.
 */
export function OrdersScreen() {
  const { toast } = useToast()
  // Phone drops this screen's own inset so the shell's single 16/32 gutter is the only padding layer
  // (note-2 #15, same as the dashboard #4) — no double-padding. Desktop keeps the clamp inset.
  const isPhone = useBreakpoint() === 'base'
  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab') as OrderTab | null
  const tab: OrderTab = TABS.some((t) => t.id === tabParam) ? (tabParam as OrderTab) : 'incoming'
  // Date filter (note-2 #30): `?date=YYYY-MM-DD` pins the board to that day; absent ⇒ the live board.
  // Bookmarkable, so it lives in the URL (constitution: bookmarkable filters are URL state).
  const dayParam = params.get('date')
  const selectedDay = dayParam && /^\d{4}-\d{2}-\d{2}$/.test(dayParam) ? dayParam : null

  const branchId = useActiveBranchId()
  const ordersQ = useOrders(branchId, selectedDay)
  const ticketsQ = useTickets(branchId)
  const tablesQ = useTables()

  const orders = ordersQ.data ?? []
  const tickets = ticketsQ.data ?? []
  const tables = tablesQ.data ?? []

  // Keep relative times and prep timers live between polls.
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const [viewing, setViewing] = useState<OrderView | null>(null)
  const [voidTarget, setVoidTarget] = useState<OrderView | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const startM = useStartTicket(branchId)
  const readyM = useReadyTicket(branchId)
  const serveM = useServeOrder(branchId)
  const bumpM = useBumpPrep(branchId)
  const voidM = useVoidOrder(branchId)
  const cashM = useCollectCash(branchId)

  const tableLabel = (tableId: string | null) =>
    tableId ? (tables.find((t) => t.id === tableId)?.label ?? 'Table') : 'No table'
  const ticketFor = (orderId: string) => tickets.find((t) => t.orderId === orderId) ?? null

  const byStage = useMemo(() => {
    const map: Record<OrderTab, OrderView[]> = { incoming: [], preparing: [], ready: [], served: [] }
    orders.forEach((o) => {
      if (o.status === 'voided') return
      map[o.status].push(o)
    })
    map.incoming.sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime())
    map.preparing.sort(
      (a, b) =>
        new Date(a.startedAt ?? a.placedAt).getTime() - new Date(b.startedAt ?? b.placedAt).getTime(),
    )
    map.ready.sort(
      (a, b) => new Date(a.readyAt ?? a.placedAt).getTime() - new Date(b.readyAt ?? b.placedAt).getTime(),
    )
    map.served.sort(
      (a, b) =>
        new Date(b.servedAt ?? b.placedAt).getTime() - new Date(a.servedAt ?? a.placedAt).getTime(),
    )
    return map
  }, [orders])

  const counts: Record<OrderTab, number> = {
    incoming: byStage.incoming.length,
    preparing: byStage.preparing.length,
    ready: byStage.ready.length,
    served: byStage.served.length,
  }

  // Both helpers preserve the OTHER param (tab ⇄ date) so switching one doesn't clear the other.
  const goTab = (t: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (t === 'incoming') next.delete('tab')
        else next.set('tab', t)
        return next
      },
      { replace: true },
    )
  const setDay = (iso: string | null) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (iso) next.set('date', iso)
        else next.delete('date')
        return next
      },
      { replace: true },
    )

  async function run(order: OrderView, action: () => Promise<unknown>, successMsg: string) {
    setBusyId(order.id)
    try {
      await action()
      toast(successMsg, 'success')
    } catch {
      toast('That didn’t go through. Please try again.', 'error')
    } finally {
      setBusyId(null)
    }
  }

  const start = (o: OrderView) => {
    const ticket = ticketFor(o.id)
    if (!ticket) {
      toast('No kitchen ticket found for this order yet.', 'error')
      return
    }
    run(o, () => startM.mutateAsync(ticket.id), `${tableLabel(o.tableId)} moved to Preparing`)
  }
  const markReady = (o: OrderView) => {
    const ticket = ticketFor(o.id)
    if (!ticket) {
      toast('No kitchen ticket found for this order yet.', 'error')
      return
    }
    run(o, () => readyM.mutateAsync(ticket.id), `${tableLabel(o.tableId)} marked as ready`)
  }
  const markServed = (o: OrderView) =>
    run(o, () => serveM.mutateAsync(o.id), `${tableLabel(o.tableId)} marked as served`)
  const addTime = (o: OrderView) =>
    run(o, () => bumpM.mutateAsync(o.id), `Added 5 mins to ${tableLabel(o.tableId)}`)
  const collectCash = (o: OrderView) =>
    run(o, () => cashM.mutateAsync(o.id), `${tableLabel(o.tableId)}'s order marked as paid (cash)`)

  const confirmVoid = () => {
    if (!voidTarget) return
    const o = voidTarget
    setVoidTarget(null)
    run(o, () => voidM.mutateAsync(o.id), `${tableLabel(o.tableId)}'s order was voided`)
  }

  const list = byStage[tab]

  return (
    <Box
      style={{
        width: '100%',
        paddingInline: isPhone ? 0 : 'clamp(24px, 6vw, 96px)',
        paddingTop: isPhone ? 0 : 48,
        paddingBottom: isPhone ? 0 : 48,
      }}
    >
      <Stack gap={6}>
        <Row gap={3} align="center">
          <Text as="h1" size={isPhone ? '2xl' : 'display'} weight="medium">
            Orders
          </Text>
          <Spacer grow />
          {/* Date filter (note-2 #30): pick a day to see that day's orders; "Today" = the live board.
              A past day is historical, so the board stops polling (see useOrders). */}
          {selectedDay ? (
            <Button variant="ghost" size="sm" onClick={() => setDay(null)}>
              Back to live
            </Button>
          ) : null}
          <DatePicker value={selectedDay} onChange={(iso) => setDay(iso)} placeholder="Today" />
        </Row>

        {/* The tab strip sticks to the top of the scroll area as the board scrolls (note-2 #19). The
            panel bg + a little vertical padding keep order cards from showing through behind it, and a
            negative top margin cancels the Stack gap so it pins flush. The strip itself scrolls on the
            x-axis (Tabs owns `overflow-x-auto`), so the page never scrolls sideways on mobile. */}
        <Box
          bg="panel"
          style={{ position: 'sticky', top: 0, zIndex: 5, marginTop: -8, paddingTop: 8, paddingBottom: 2 }}
        >
          <Tabs
            label="Order stages"
            stepper
            tabs={TABS.map((t) => ({ id: t.id, label: t.label, count: counts[t.id] }))}
            value={tab}
            onChange={goTab}
          />
        </Box>

        <QueryState
          query={ordersQ}
          skeleton={
            <Stack gap={4}>
              <Skeleton height={132} width="100%" rounded="md" />
              <Skeleton height={132} width="100%" rounded="md" />
              <Skeleton height={132} width="100%" rounded="md" />
            </Stack>
          }
        >
          {() =>
            list.length === 0 ? (
              <EmptyState
                icon={<ClipboardList size={22} />}
                title={EMPTY_TITLE[tab]}
                message={EMPTY[tab]}
                minHeight={320}
              />
            ) : (
              <Stack gap={4}>
                {list.map((o) => (
                  <OrderBoardCard
                    key={o.id}
                    order={o}
                    tableLabel={tableLabel(o.tableId)}
                    now={now}
                    busy={busyId === o.id}
                    onStart={() => start(o)}
                    onMarkReady={() => markReady(o)}
                    onMarkServed={() => markServed(o)}
                    onAddTime={() => addTime(o)}
                    onVoid={() => setVoidTarget(o)}
                    onView={() => setViewing(o)}
                    onCollectCash={() => collectCash(o)}
                  />
                ))}
              </Stack>
            )
          }
        </QueryState>
      </Stack>

      <Modal
        open={!!viewing}
        title={viewing ? `${tableLabel(viewing.tableId)} · ${viewing.ref}` : undefined}
        onClose={() => setViewing(null)}
      >
        {viewing ? (
          <Stack gap={4}>
            <Text size="sm" tone="text-muted">
              Placed {clock(viewing.placedAt)} · {countLabel(viewing)} ·{' '}
              {viewing.paymentState === 'paid' ? 'Paid' : 'Unpaid'}
            </Text>
            <OrderLines order={viewing} />
            <Divider />
            <Row gap={4} align="center">
              <Text weight="medium">Total</Text>
              <Spacer grow />
              <Text weight="medium">{formatMoney(viewing.total)}</Text>
            </Row>
          </Stack>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={!!voidTarget}
        title={voidTarget ? `Void this order for ${tableLabel(voidTarget.tableId)}?` : ''}
        description="This can't be undone. The order will be removed from every tab."
        confirmLabel="Void order"
        danger
        loading={!!voidTarget && busyId === voidTarget.id}
        onConfirm={confirmVoid}
        onCancel={() => setVoidTarget(null)}
      />
    </Box>
  )
}
