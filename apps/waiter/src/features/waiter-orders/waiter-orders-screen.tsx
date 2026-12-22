import { useMemo, useState } from 'react'
import { Box, Grid, ListRow, OrderCard, QueryState, Skeleton, Stack, Tabs, Text, useToast } from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { WaiterShell } from '../../app/shell/waiter-shell'
import { useBranchId, useOrderActions, useOrders, useTableLabels, useWaiterLiveSync } from '../../data/use-waiter'
import type { OrderView } from '../../data/types'
import { useNow } from '../parts/use-now'
import { EmptyPanel, PageTitle, SectionLabel, TodaySummary } from '../parts/waiter-parts'
import { lineSummary, lineToItem, minsAgo, orderTotal, tableLabelFor, tableNumberFor } from '../parts/order-view'

type Filter = 'ready' | 'kitchen' | 'served'

/**
 * @figma-screen Waiter · Orders
 * @figma-node   2106:257 (mobile) / 2116:1097 (tablet)
 * @route /waiter/orders
 *
 * Ready-to-serve cards (frozen OrderCard) + a tabbed In-kitchen / Served list. Ported from the old
 * `waiter-orders-screen.tsx`: same endpoints (GET branch orders, POST order serve), same SSE live
 * sync, same "Your shift today" summary (served / in-kitchen / running-late, all order-scoped).
 */
export function WaiterOrdersScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()
  const ordersQ = useOrders(branchId)
  const labelsQ = useTableLabels(branchId)
  const { serve } = useOrderActions(branchId)
  useWaiterLiveSync(branchId)
  const nowMs = useNow(15_000)
  const [filter, setFilter] = useState<Filter>('ready')

  const orders = ordersQ.data ?? []
  const labels = labelsQ.data ?? []

  const ready = useMemo(() => orders.filter((o) => o.status === 'ready'), [orders])
  const kitchen = useMemo(() => orders.filter((o) => o.status === 'incoming' || o.status === 'preparing'), [orders])
  const served = useMemo(() => orders.filter((o) => o.status === 'served'), [orders])

  const lateCount = kitchen.filter(
    (o) => o.status === 'preparing' && o.startedAt && minsAgo(o.startedAt, nowMs) > o.prepTargetMinutes,
  ).length

  function onServe(o: OrderView) {
    serve.mutate(o.id, {
      onSuccess: () => toast(`Order ${o.ref} marked as served`, 'success'),
      onError: (err) =>
        toast(err instanceof ApiError ? resolveError(err).message : 'Could not mark as served.', 'error'),
    })
  }

  const tabs = [
    { id: 'ready', label: 'Ready to serve', count: ready.length },
    { id: 'kitchen', label: 'In kitchen', count: kitchen.length },
    { id: 'served', label: 'Served', count: served.length },
  ]

  return (
    <WaiterShell>
      <Stack gap={5}>
        <PageTitle title="Orders" />
        <Tabs tabs={tabs} value={filter} onChange={(v) => setFilter(v as Filter)} label="Filter orders" />

        <QueryState
          query={ordersQ}
          skeleton={
            <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
              <Skeleton height={160} width="100%" rounded="md" />
              <Skeleton height={160} width="100%" rounded="md" />
              <Skeleton height={160} width="100%" rounded="md" />
            </Grid>
          }
        >
          {() => (
            <Stack gap={5}>
        {filter === 'ready' && (
          <Stack gap={3}>
            <SectionLabel>Ready to serve</SectionLabel>
            {ready.length === 0 ? (
              <EmptyPanel>Nothing at the pass. You&rsquo;ll get a buzz when food is ready.</EmptyPanel>
            ) : (
              <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={4}>
                {ready.map((o) => (
                  <OrderCard
                    key={o.id}
                    tableNumber={tableNumberFor(o.tableId, labels)}
                    orderId={o.ref}
                    meta={o.guestName ?? undefined}
                    placedTime={o.readyAt ? `Ready ${minsAgo(o.readyAt, nowMs)}m ago` : 'Ready now'}
                    total={orderTotal(o)}
                    paymentStatus={o.paymentState}
                    status="ready"
                    items={o.lines.map(lineToItem)}
                    kitchenNote={o.note ?? undefined}
                    primaryActionLabel="Mark as served"
                    onPrimaryAction={() => onServe(o)}
                  />
                ))}
              </Grid>
            )}
          </Stack>
        )}

        {filter === 'kitchen' && (
          <Stack gap={3}>
            <SectionLabel>In the kitchen</SectionLabel>
            <OrderList rows={kitchen} labels={labels} nowMs={nowMs} emptyText="Nothing cooking right now." />
          </Stack>
        )}

        {filter === 'served' && (
          <Stack gap={3}>
            <SectionLabel>Served</SectionLabel>
            <OrderList rows={served} labels={labels} nowMs={nowMs} emptyText="Nothing served yet this shift." />
          </Stack>
        )}

        <Stack gap={3}>
          <SectionLabel>Your shift today</SectionLabel>
          <TodaySummary
            stats={[
              { value: String(served.length), label: 'served today' },
              { value: String(kitchen.length), label: 'in kitchen' },
              { value: String(lateCount), label: 'running late' },
            ]}
          />
        </Stack>
            </Stack>
          )}
        </QueryState>
      </Stack>
    </WaiterShell>
  )
}

/** A plain list of orders (In-kitchen / Served tabs): table label, line summary, and the age. */
function OrderList({
  rows,
  labels,
  nowMs,
  emptyText,
}: Readonly<{ rows: OrderView[]; labels: { id: string; label: string }[]; nowMs: number; emptyText: string }>) {
  if (rows.length === 0) return <EmptyPanel>{emptyText}</EmptyPanel>
  return (
    <Box border="border" radius="card" bg="panel" style={{ overflow: 'hidden' }}>
      <Stack>
        {rows.map((r) => {
          const mins = r.status === 'served' ? (r.servedAt ? minsAgo(r.servedAt, nowMs) : 0) : minsAgo(r.placedAt, nowMs)
          const late = r.status !== 'served' && r.startedAt && minsAgo(r.startedAt, nowMs) > r.prepTargetMinutes
          return (
            <ListRow
              key={r.id}
              title={`Order ${r.ref} · ${tableLabelFor(r.tableId, labels)}`}
              subtitle={lineSummary(r)}
              value={
                <Text size="sm" weight="medium" tone={late ? 'text-danger' : 'text'}>
                  {r.status === 'served' ? `${mins}m ago` : `${mins}m`}
                </Text>
              }
            />
          )
        })}
      </Stack>
    </Box>
  )
}
