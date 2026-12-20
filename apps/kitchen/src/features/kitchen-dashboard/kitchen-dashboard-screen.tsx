import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chart,
  Flex,
  Grid,
  Input,
  LinkButton,
  QueryState,
  Row,
  Skeleton,
  Stack,
  StatCard,
  Text,
  useToast,
} from '@servd/ui'
import type { ChartPoint } from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { KitchenShell } from '../../app/shell/kitchen-shell'
import {
  useBranchId,
  useKitchenHeader,
  useKitchenLiveSync,
  useOrders,
  useStationActions,
  useStations,
  useTickets,
} from '../../data/use-kitchen'
import type { OrderView, StationView } from '../../data/types'

function minsBetween(a: string, b: string) {
  return Math.max(0, Math.floor((new Date(b).getTime() - new Date(a).getTime()) / 60_000))
}

function isToday(iso: string, now: Date) {
  const d = new Date(iso)
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
}

function isLateNow(order: OrderView, nowMs: number) {
  if (order.status !== 'preparing' || !order.startedAt) return false
  return Math.floor((nowMs - new Date(order.startedAt).getTime()) / 60_000) > order.prepTargetMinutes
}

function formatHour(h: number) {
  const period = h >= 12 ? 'pm' : 'am'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}${period}`
}

/** Real hourly bucket of orders placed today, for the hours that have actually happened (no fabricated
 * buckets). This is the one dashboard metric with full real support — every order's `placedAt` is real. */
function ordersByHour(orders: OrderView[], now: Date) {
  const currentHour = now.getHours()
  const todays = orders.filter((o) => isToday(o.placedAt, now))
  const counts = new Array<number>(currentHour + 1).fill(0)
  for (const o of todays) {
    const h = new Date(o.placedAt).getHours()
    if (h <= currentHour) counts[h] = (counts[h] ?? 0) + 1
  }
  const data: ChartPoint[] = counts.map((value, h) => ({
    label: h === currentHour ? 'Now' : formatHour(h),
    value,
  }))
  const peakIdx = counts.reduce((best, v, i) => (v > (counts[best] ?? 0) ? i : best), 0)
  return {
    data,
    highlightIndex: currentHour,
    peakLabel: `Peak: ${peakIdx === currentHour ? 'Now' : formatHour(peakIdx)} · ${counts[peakIdx] ?? 0} orders`,
  }
}

/** Per-dish order count today (real, from `OrderLineView.itemName`). Average prep time per dish is NOT
 * tracked by the backend (flagged in KITCHEN-GAPS.md), so this is count-only. */
function dishCountsToday(orders: OrderView[], now: Date) {
  const counts = new Map<string, number>()
  for (const o of orders) {
    if (!isToday(o.placedAt, now)) continue
    for (const l of o.lines) counts.set(l.itemName, (counts.get(l.itemName) ?? 0) + l.qty)
  }
  return [...counts.entries()]
    .map(([name, orderCount]) => ({ name, orderCount }))
    .sort((a, b) => b.orderCount - a.orderCount)
    .slice(0, 4)
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <Box border="border" radius="card" bg="panel" p={5}>
      {children}
    </Box>
  )
}

function StationRow({
  station,
  activeCount,
  onRename,
  onRemove,
}: {
  station: StationView
  activeCount: number
  onRename: (name: string) => void
  onRemove: () => void
}) {
  return (
    <Row gap={3} align="center" justify="between">
      <Box style={{ flex: 1, minWidth: 0 }}>
        <Input
          defaultValue={station.name}
          onBlur={(e) => onRename(e.target.value)}
          aria-label={`Rename ${station.name}`}
        />
      </Box>
      <Text size="xs" tone="text-muted">
        {activeCount} active
      </Text>
      <LinkButton variant="danger" size="sm" onClick={onRemove}>
        Remove
      </LinkButton>
    </Row>
  )
}

/**
 * @figma-screen Kitchen · Dashboard
 * @figma-node   2108:428
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2108-428
 * @figma-mobile 2115:911
 * @route /kitchen/dashboard
 * @figma-note "Today in the kitchen" — KPI tiles, orders-by-hour bar chart, slowest dishes (count
 *   only — avg prep not backed), stations manager. Live via SSE + 10s poll.
 */
export function KitchenDashboardScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()

  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  useKitchenLiveSync(branchId)
  const ordersQ = useOrders(branchId)
  const ticketsQ = useTickets(branchId)
  const stationsQ = useStations(branchId)
  const { restaurantName, branchName } = useKitchenHeader(branchId)
  const stationActions = useStationActions(branchId)

  const orders = ordersQ.data ?? []
  const tickets = ticketsQ.data ?? []
  const stations = stationsQ.data ?? []

  const [newStationName, setNewStationName] = useState('')

  async function createStation() {
    if (!branchId || !newStationName.trim()) return
    try {
      await stationActions.create.mutateAsync({ name: newStationName.trim(), sortOrder: stations.length })
      setNewStationName('')
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'Could not add the station.', 'error')
    }
  }

  async function renameStation(station: StationView, name: string) {
    if (!name.trim() || name.trim() === station.name) return
    try {
      await stationActions.rename.mutateAsync({ id: station.id, name: name.trim(), sortOrder: station.sortOrder })
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'Could not rename the station.', 'error')
    }
  }

  async function removeStation(station: StationView) {
    try {
      await stationActions.remove.mutateAsync(station.id)
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'Could not remove the station.', 'error')
    }
  }

  const nowMs = now.getTime()
  const ordersToday = orders.filter((o) => isToday(o.placedAt, now))
  const readyOrServed = ordersToday.filter(
    (o) => (o.status === 'ready' || o.status === 'served') && o.readyAt && o.startedAt,
  )
  const avgPrepTime =
    readyOrServed.length === 0
      ? '—'
      : `${Math.round(readyOrServed.reduce((sum, o) => sum + minsBetween(o.startedAt!, o.readyAt!), 0) / readyOrServed.length)} min`
  const lateRightNow = orders.filter((o) => isLateNow(o, nowMs)).length
  const cancelledToday = ordersToday.filter((o) => o.status === 'voided').length

  const kpis = [
    { label: 'Orders today', value: String(ordersToday.length) },
    { label: 'Avg prep time', value: avgPrepTime },
    { label: 'Late right now', value: String(lateRightNow) },
    { label: 'Cancelled today', value: String(cancelledToday) },
  ]

  const chart = useMemo(() => ordersByHour(orders, now), [orders, now])
  const dishes = useMemo(() => dishCountsToday(orders, now), [orders, now])

  return (
    <KitchenShell active="dashboard" restaurantName={restaurantName} branchName={branchName}>
      <Box p={5}>
        <Stack gap={6}>
          <Stack gap={1}>
            <Text size="xl" weight="semibold">
              Today in the kitchen
            </Text>
            <Text size="body-sm" tone="text-muted">
              {now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' })} · updates
              live
            </Text>
          </Stack>

          <QueryState
            query={ordersQ}
            skeleton={
              <Stack gap={6}>
                <Grid cols={{ base: 2, lg: 4 }} gap={4}>
                  <StatCard loading label="" value="" />
                  <StatCard loading label="" value="" />
                  <StatCard loading label="" value="" />
                  <StatCard loading label="" value="" />
                </Grid>
                <Flex direction="row" gap={5} align="start" wrap>
                  <Box style={{ flex: 1, minWidth: 320 }}>
                    <Skeleton height={280} width="100%" rounded="md" />
                  </Box>
                  <Box style={{ width: 360, maxWidth: '100%' }}>
                    <Skeleton height={280} width="100%" rounded="md" />
                  </Box>
                </Flex>
              </Stack>
            }
          >
            {() => (
              <Stack gap={6}>
          <Grid cols={{ base: 2, lg: 4 }} gap={4}>
            {kpis.map((kpi) => (
              <StatCard key={kpi.label} label={kpi.label} value={kpi.value} />
            ))}
          </Grid>

          <Flex direction="row" gap={5} align="start" wrap>
            <Box style={{ flex: 1, minWidth: 320 }}>
              <Panel>
                <Stack gap={4}>
                  <Flex direction="row" justify="between" align="center" wrap gap={2}>
                    <Text size="base" weight="semibold">
                      Orders by hour
                    </Text>
                    <Text size="body-sm" tone="text-muted">
                      {chart.peakLabel}
                    </Text>
                  </Flex>
                  <Chart
                    type="bar"
                    data={chart.data}
                    highlightIndex={chart.highlightIndex}
                    highlightTooltip
                    yAxis
                    label="Orders placed per hour today"
                  />
                </Stack>
              </Panel>
            </Box>

            <Box style={{ width: 360, maxWidth: '100%' }}>
              <Stack gap={5}>
                <Panel>
                  <Stack gap={3}>
                    <Row justify="between" align="center">
                      <Text size="base" weight="semibold">
                        Slowest dishes
                      </Text>
                      <Text size="xs" tone="text-muted">
                        by order count
                      </Text>
                    </Row>
                    {dishes.length === 0 ? (
                      <Text size="body-sm" tone="text-muted">
                        No orders yet today.
                      </Text>
                    ) : (
                      <Stack gap={4}>
                        {dishes.map((dish) => (
                          <Row key={dish.name} justify="between" align="center" gap={3}>
                            <Text size="sm">{dish.name}</Text>
                            <Text size="body-sm" tone="text-muted">
                              {dish.orderCount}×
                            </Text>
                          </Row>
                        ))}
                      </Stack>
                    )}
                    <Text size="xs" tone="text-muted">
                      Average prep time per dish isn&rsquo;t tracked by the backend yet — flagged in
                      KITCHEN-GAPS.md.
                    </Text>
                  </Stack>
                </Panel>

                <Panel>
                  <Stack gap={3}>
                    <Text size="base" weight="semibold">
                      Stations right now
                    </Text>
                    {stations.length === 0 ? (
                      <Text size="body-sm" tone="text-muted">
                        No stations yet. Add one below — tickets can then be routed to it from the Orders
                        board.
                      </Text>
                    ) : (
                      <Stack gap={2}>
                        {stations.map((station) => (
                          <StationRow
                            key={station.id}
                            station={station}
                            activeCount={
                              tickets.filter((t) => t.stationId === station.id && t.status !== 'ready').length
                            }
                            onRename={(name) => renameStation(station, name)}
                            onRemove={() => removeStation(station)}
                          />
                        ))}
                      </Stack>
                    )}
                    <Row gap={2} align="center">
                      <Box style={{ flex: 1, minWidth: 0 }}>
                        <Input
                          value={newStationName}
                          onChange={(e) => setNewStationName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') createStation()
                          }}
                          placeholder="New station name"
                        />
                      </Box>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={createStation}
                        disabled={stationActions.create.isPending || !newStationName.trim()}
                      >
                        Add
                      </Button>
                    </Row>
                  </Stack>
                </Panel>
              </Stack>
            </Box>
          </Flex>
              </Stack>
            )}
          </QueryState>
        </Stack>
      </Box>
    </KitchenShell>
  )
}
