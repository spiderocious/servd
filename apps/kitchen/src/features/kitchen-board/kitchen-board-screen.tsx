import { useEffect, useState } from 'react'
import { Board, BoardColumn, Box, EmptyState, KitchenTicket, QueryState, Select, Skeleton, Stack, useToast } from '@servd/ui'
import type { TicketStatus } from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { KitchenShell } from '../../app/shell/kitchen-shell'
import {
  useBranchId,
  useKitchenHeader,
  useKitchenLiveSync,
  useOrders,
  useStaffTables,
  useStations,
  useTicketActions,
  useTickets,
} from '../../data/use-kitchen'
import type { OrderView, TicketView } from '../../data/types'
import {
  columnFor,
  doneAgoLabel,
  isLate,
  orderLineToItem,
  tableHeaderLabel,
  ticketHeader,
  ticketForOrder,
  ticketLineToItem,
  timerLabel,
} from '../../data/ticket-view'

const COLUMNS: { id: TicketStatus; label: string; accent: string; empty: string }[] = [
  { id: 'new', label: 'New', accent: 'bg-brand', empty: 'New orders will land here as they come in.' },
  { id: 'preparing', label: 'Preparing', accent: 'bg-warning-solid', empty: 'Start a ticket to move it here.' },
  { id: 'ready', label: 'Ready', accent: 'bg-positive-solid', empty: 'Finished tickets wait here for pickup.' },
]

function minsBetween(a: string, bMs: number) {
  return Math.max(0, Math.floor((bMs - new Date(a).getTime()) / 60_000))
}

/**
 * @figma-screen Kitchen · Orders board (Display)
 * @figma-node   2107:394
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2107-394
 * @figma-mobile 2115:683
 * @route /kitchen/display
 * @figma-note Kanban New/Preparing/Ready board of KitchenTicket cards. Live via SSE + 10s poll.
 */
export function KitchenBoardScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()

  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  useKitchenLiveSync(branchId)
  const ordersQ = useOrders(branchId)
  const ticketsQ = useTickets(branchId)
  const tablesQ = useStaffTables(branchId)
  const stationsQ = useStations(branchId)
  const { restaurantName, branchName } = useKitchenHeader(branchId)
  const actions = useTicketActions(branchId)

  const orders = ordersQ.data ?? []
  const tickets = ticketsQ.data ?? []
  const tables = tablesQ.data ?? []
  const stations = stationsQ.data ?? []

  const [busyId, setBusyId] = useState<string | null>(null)

  async function run(key: string, action: () => Promise<unknown>, successMsg: string) {
    setBusyId(key)
    try {
      await action()
      toast(successMsg, 'success')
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

  function routeTicket(order: OrderView, ticket: TicketView, stationId: string | null) {
    run(
      `${order.id}-station`,
      () => actions.routeStation.mutateAsync({ ticketId: ticket.id, stationId }),
      stationId ? 'Ticket routed' : 'Ticket unrouted',
    )
  }

  // Header stats (all real off the orders feed).
  const done = orders.filter((o) => (o.status === 'ready' || o.status === 'served') && o.readyAt && o.startedAt)
  const avgPrepToday =
    done.length === 0
      ? '—'
      : `${Math.round(
          done.reduce((sum, o) => sum + minsBetween(o.startedAt!, new Date(o.readyAt!).getTime()), 0) / done.length,
        )}m`
  const servedToday = orders.filter((o) => o.status === 'served').length
  const rightNowLate = orders.filter((o) => isLate(o, now)).length

  return (
    <KitchenShell
      active="orders"
      restaurantName={restaurantName}
      branchName={branchName}
      headerStats={{ avgPrepToday, servedToday, rightNowLate }}
    >
      <Box p={4} h="full">
        <QueryState
          query={ordersQ}
          skeleton={
            <Board>
              {COLUMNS.map((col) => (
                <BoardColumn key={col.id} title={col.label} count={0} accentClassName={col.accent}>
                  <Stack gap={3}>
                    <Skeleton height={120} width="100%" rounded="md" />
                    <Skeleton height={120} width="100%" rounded="md" />
                  </Stack>
                </BoardColumn>
              ))}
            </Board>
          }
        >
          {() => (
            <Board>
          {COLUMNS.map((col) => {
            const columnOrders = orders.filter((o) => columnFor(o) === col.id)
            return (
              <BoardColumn
                key={col.id}
                title={col.label}
                count={columnOrders.length}
                accentClassName={col.accent}
                emptyState={
                  columnOrders.length === 0 ? (
                    <EmptyState variant="bare" minHeight={120} title="All clear" message={col.empty} />
                  ) : undefined
                }
              >
                {columnOrders.map((order) => {
                  const ticket = ticketForOrder(tickets, order.id)
                  const items = ticket
                    ? ticket.lines.map((l) => ticketLineToItem(l, doneAgoLabel(l.doneAt, now)))
                    : order.lines.map(orderLineToItem)
                  return (
                    <KitchenTicket
                      key={order.id}
                      tableNumber={ticketHeader(tableHeaderLabel(order.tableId, tables), order.guestName)}
                      orderId={order.ref}
                      timerLabel={timerLabel(order, now)}
                      late={isLate(order, now)}
                      status={col.id}
                      items={items}
                      onToggleItem={
                        order.status !== 'ready' && ticket
                          ? (i) => toggleItem(order, ticket, ticket.lines[i]!.orderLineId)
                          : undefined
                      }
                      onAction={order.status !== 'ready' ? () => advance(order, ticket) : undefined}
                      actionDisabled={busyId === order.id || (order.status !== 'ready' && !ticket)}
                      footerSlot={
                        ticket && stations.length > 0 ? (
                          <Select
                            value={ticket.stationId ?? ''}
                            onChange={(e) => routeTicket(order, ticket, e.target.value || null)}
                            disabled={busyId === `${order.id}-station`}
                            aria-label="Route to station"
                          >
                            <option value="">No station</option>
                            {stations.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                          </Select>
                        ) : undefined
                      }
                    />
                  )
                })}
              </BoardColumn>
            )
          })}
            </Board>
          )}
        </QueryState>
      </Box>
    </KitchenShell>
  )
}
