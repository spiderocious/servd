import { useEffect, useState } from 'react'
import { Box, Center, Grid, KitchenTicket, QueryState, Skeleton, Stack, Tabs, Text, useToast } from '@servd/ui'
import type { TabItem, TicketStatus } from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { KitchenShell } from '../../app/shell/kitchen-shell'
import {
  useBranchId,
  useKitchenHeader,
  useKitchenLiveSync,
  useOrders,
  useStaffTables,
  useTicketActions,
  useTickets,
} from '../../data/use-kitchen'
import type { OrderView, TicketView } from '../../data/types'
import {
  columnFor,
  isLate,
  orderLineToItem,
  tableHeaderLabel,
  ticketForOrder,
  ticketLineToItem,
  timerLabel,
} from '../../data/ticket-view'

function minsBetween(a: string, bMs: number) {
  return Math.max(0, Math.floor((bMs - new Date(a).getTime()) / 60_000))
}

const TAB_LABELS: Record<TicketStatus, string> = { new: 'Incoming', preparing: 'Preparing', ready: 'Ready' }

/**
 * @figma-screen Kitchen · Orders (tabbed ticket list)
 * @figma-node   2115:683
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2115-683
 * @route /kitchen/orders
 * @figma-note A tabbed Incoming/Preparing/Ready ticket list (the mobile-first variant of the board).
 *   Same live data as the board; one status at a time in a responsive grid.
 */
export function KitchenOrdersScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()

  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const [activeTab, setActiveTab] = useState<TicketStatus>('new')
  const [busyId, setBusyId] = useState<string | null>(null)

  useKitchenLiveSync(branchId)
  const ordersQ = useOrders(branchId)
  const ticketsQ = useTickets(branchId)
  const tablesQ = useStaffTables(branchId)
  const { restaurantName, branchName } = useKitchenHeader(branchId)
  const actions = useTicketActions(branchId)

  const orders = ordersQ.data ?? []
  const tickets = ticketsQ.data ?? []
  const tables = tablesQ.data ?? []

  const countFor = (status: TicketStatus) => orders.filter((o) => columnFor(o) === status).length

  const tabs: TabItem[] = (['new', 'preparing', 'ready'] as TicketStatus[]).map((id) => ({
    id,
    label: TAB_LABELS[id],
    count: countFor(id),
  }))

  const visible = orders.filter((o) => columnFor(o) === activeTab)

  async function run(key: string, action: () => Promise<unknown>, msg: string) {
    setBusyId(key)
    try {
      await action()
      toast(msg, 'success')
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'That action failed.', 'error')
    } finally {
      setBusyId(null)
    }
  }

  function advance(order: OrderView, ticket: TicketView | undefined) {
    if (!ticket) return
    if (order.status === 'incoming') {
      run(order.id, () => actions.start.mutateAsync(ticket.id), 'Ticket moved to Preparing')
    } else if (order.status === 'preparing') {
      run(order.id, () => actions.ready.mutateAsync(ticket.id), 'Ticket marked Ready')
    }
  }

  function toggleItem(order: OrderView, ticket: TicketView, lineId: string) {
    run(order.id, () => actions.toggleLine.mutateAsync({ ticketId: ticket.id, lineId }), 'Item updated')
  }

  // Header stats (consistent with the board).
  const done = orders.filter((o) => (o.status === 'ready' || o.status === 'served') && o.readyAt && o.startedAt)
  const avgPrepToday =
    done.length === 0
      ? '—'
      : `${Math.round(done.reduce((sum, o) => sum + minsBetween(o.startedAt!, new Date(o.readyAt!).getTime()), 0) / done.length)}m`

  return (
    <KitchenShell
      active="orders"
      restaurantName={restaurantName}
      branchName={branchName}
      headerStats={{
        avgPrepToday,
        servedToday: orders.filter((o) => o.status === 'served').length,
        rightNowLate: orders.filter((o) => isLate(o, now)).length,
      }}
    >
      <Stack gap={4}>
        <Box px={5} pt={4}>
          <Tabs tabs={tabs} value={activeTab} onChange={(id) => setActiveTab(id as TicketStatus)} label="Order status" />
        </Box>

        <Box px={5} pb={5}>
          <QueryState
            query={ordersQ}
            skeleton={
              <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
                <Skeleton height={180} width="100%" rounded="md" />
                <Skeleton height={180} width="100%" rounded="md" />
                <Skeleton height={180} width="100%" rounded="md" />
              </Grid>
            }
          >
            {() =>
              visible.length === 0 ? (
                <Center style={{ minHeight: 280 }}>
                  <Stack gap={1} align="center">
                    <Text size="base" weight="medium" tone="text-muted">
                      No {activeTab === 'new' ? 'incoming' : TAB_LABELS[activeTab].toLowerCase()} orders
                    </Text>
                    <Text size="body-sm" tone="text-muted">
                      Orders will appear here when they come in.
                    </Text>
                  </Stack>
                </Center>
              ) : (
                <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
                  {visible.map((order) => {
                const ticket = ticketForOrder(tickets, order.id)
                const items = ticket
                  ? ticket.lines.map((l) => ticketLineToItem(l, null))
                  : order.lines.map(orderLineToItem)
                return (
                  <KitchenTicket
                    key={order.id}
                    tableNumber={tableHeaderLabel(order.tableId, tables)}
                    orderId={order.ref}
                    timerLabel={timerLabel(order, now)}
                    late={isLate(order, now)}
                    status={activeTab}
                    items={items}
                    onToggleItem={
                      order.status !== 'ready' && ticket
                        ? (i) => toggleItem(order, ticket, ticket.lines[i]!.orderLineId)
                        : undefined
                    }
                    onAction={order.status !== 'ready' ? () => advance(order, ticket) : undefined}
                    actionDisabled={busyId === order.id || (order.status !== 'ready' && !ticket)}
                  />
                )
              })}
                </Grid>
              )
            }
          </QueryState>
        </Box>
      </Stack>
    </KitchenShell>
  )
}
