import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { formatMoney } from '@servd/core'
import {
  Box,
  ConfirmDialog,
  Divider,
  Modal,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  Stack,
  Tabs,
  Text,
  useToast,
} from '@servd/ui'
import { ChevronDown } from '@icons'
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
  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab') as OrderTab | null
  const tab: OrderTab = TABS.some((t) => t.id === tabParam) ? (tabParam as OrderTab) : 'incoming'

  const branchId = useActiveBranchId()
  const ordersQ = useOrders(branchId)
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

  const goTab = (t: string) => setParams(t === 'incoming' ? {} : { tab: t }, { replace: true })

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
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 48,
      }}
    >
      <Stack gap={6}>
        <Row gap={3} align="center">
          <Text as="h1" size="display" weight="medium">
            Orders
          </Text>
          <Spacer grow />
          <Box
            border="border"
            radius="pill"
            px={4}
            py={2}
            color="text-muted"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Text size="sm" weight="medium" tone="text">
              Today
            </Text>
            <ChevronDown size={16} />
          </Box>
        </Row>

        <Tabs
          label="Order stages"
          stepper
          tabs={TABS.map((t) => ({ id: t.id, label: t.label, count: counts[t.id] }))}
          value={tab}
          onChange={goTab}
        />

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
              <Box border="border" radius="card" p={8}>
                <Text tone="text-muted" align="center">
                  {EMPTY[tab]}
                </Text>
              </Box>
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
