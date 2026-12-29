import { useMemo, useState } from 'react'
import { Badge, Box, Button, CallCard, Grid, QueryState, Row, Skeleton, Stack, Tabs, Text, useToast } from '@servd/ui'
import { ApiError, resolveError } from '@servd/core'
import { WaiterShell } from '../../app/shell/waiter-shell'
import {
  useBranchId,
  useCallActions,
  useCalls,
  useTableLabels,
  useWaiterLiveSync,
} from '../../data/use-waiter'
import type { CallView } from '../../data/types'
import { useNow } from '../parts/use-now'
import { EmptyPanel, PageTitle, SectionLabel, TableTile, TodaySummary } from '../parts/waiter-parts'
import { avgResponse, clock, secsSince, tableLabelFor, tableTagFor } from '../parts/order-view'

type Filter = 'waiting' | 'mine' | 'done'

/** Seconds a call has been running, by status. */
function secOf(c: CallView, nowMs: number): number {
  if (c.status === 'accepted' && c.acceptedAt) return secsSince(c.acceptedAt, nowMs)
  if (c.status === 'done' && c.doneAt) {
    return Math.max(0, Math.floor((new Date(c.doneAt).getTime() - new Date(c.createdAt).getTime()) / 1000))
  }
  return secsSince(c.createdAt, nowMs)
}

/**
 * @figma-screen Waiter · Calls
 * @figma-node   2106:41 (mobile) / 2116:920 (tablet); active-call overlay 2106:205
 * @route /waiter/calls
 *
 * The calls board: Waiting / Mine / Done filters, accept / pass / mark-done. Ported from the old
 * `waiter-calls-screen.tsx` — same endpoints (GET branch calls, POST accept/pass/done), same SSE
 * sync, same "answered / avg response / waiting" summary. Waiting calls use the frozen `CallCard`;
 * accepted ("mine") calls use a richer app-local card (separate component, per the shared-vs-separate
 * rule) with the on-it timer + mark-done.
 */
export function WaiterCallsScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()
  const callsQ = useCalls(branchId)
  const labelsQ = useTableLabels(branchId)
  const { accept, pass, done, help } = useCallActions(branchId)
  useWaiterLiveSync(branchId)
  const nowMs = useNow(1000)
  const [filter, setFilter] = useState<Filter>('waiting')

  const calls = callsQ.data ?? []
  const labels = labelsQ.data ?? []

  const mine = useMemo(() => calls.filter((c) => c.status === 'accepted'), [calls])
  const waiting = useMemo(() => calls.filter((c) => c.status === 'waiting'), [calls])
  const doneCalls = useMemo(() => calls.filter((c) => c.status === 'done' || c.status === 'cancelled'), [calls])

  const onAccept = (c: CallView) =>
    accept.mutate(c.id, {
      onSuccess: () => toast('You’re on it. The guest has been told.', 'success'),
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not accept.', 'error'),
    })
  const onPass = (c: CallView) =>
    pass.mutate(c.id, {
      onSuccess: () => toast('Passed. Other waiters on shift can take it, and the manager is alerted if no one can.', 'success'),
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not pass.', 'error'),
    })
  const onDone = (c: CallView) =>
    done.mutate(c.id, {
      onSuccess: () => toast('Call marked as done', 'success'),
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not finish.', 'error'),
    })
  const onHelp = (c: CallView) =>
    help.mutate(
      { tableId: c.tableId, areaId: c.areaId },
      {
        onSuccess: () => toast('Help is on the way. Other waiters have been alerted.', 'success'),
        onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not call for help.', 'error'),
      },
    )

  const tabs = [
    { id: 'waiting', label: 'Waiting', count: waiting.length },
    { id: 'mine', label: 'Mine', count: mine.length },
    { id: 'done', label: 'Done', count: doneCalls.length },
  ]

  return (
    <WaiterShell>
      <Stack gap={5}>
        <PageTitle
          title="Calls"
          subtitle={
            waiting.length === 0
              ? 'No tables are waiting on your floor'
              : `${waiting.length} ${waiting.length === 1 ? 'table is' : 'tables are'} waiting`
          }
        />
        <Tabs tabs={tabs} value={filter} onChange={(v) => setFilter(v as Filter)} label="Filter calls" />

        <QueryState
          query={callsQ}
          skeleton={
            <Grid cols={{ base: 1, md: 2 }} gap={4}>
              <Skeleton height={140} width="100%" rounded="md" />
              <Skeleton height={140} width="100%" rounded="md" />
            </Grid>
          }
        >
          {() => (
            <Stack gap={5}>
        {/* You're-on-it section always shows your accepted calls (except on the Done tab). */}
        {filter !== 'done' && mine.length > 0 && (
          <Stack gap={3}>
            <SectionLabel>You&rsquo;re on it</SectionLabel>
            <Grid cols={{ base: 1, md: 2 }} gap={4}>
              {mine.map((c) => (
                <MineCard
                  key={c.id}
                  call={c}
                  sec={secOf(c, nowMs)}
                  tableNumber={tableTagFor(c.tableId, labels)}
                  onDone={() => onDone(c)}
                  onHelp={() => onHelp(c)}
                />
              ))}
            </Grid>
          </Stack>
        )}

        {filter === 'waiting' && (
          <Stack gap={3}>
            <SectionLabel>Waiting</SectionLabel>
            {waiting.length === 0 ? (
              <EmptyPanel>No one is waiting. New calls show up here.</EmptyPanel>
            ) : (
              <Grid cols={{ base: 1, md: 2 }} gap={4}>
                {waiting.map((c) => (
                  <CallCard
                    tableCaption={null}
                    key={c.id}
                    tableNumber={tableTagFor(c.tableId, labels)}
                    reason={c.reasonLabel ?? 'Call'}
                    location={c.source === 'kitchen' ? 'From the kitchen' : c.source === 'staff' ? 'From a waiter' : 'From a guest'}
                    note={c.note ?? undefined}
                    timer={clock(secOf(c, nowMs))}
                    accepting={accept.isPending}
                    onAccept={() => onAccept(c)}
                    onPass={() => onPass(c)}
                  />
                ))}
              </Grid>
            )}
          </Stack>
        )}

        {filter === 'mine' && mine.length === 0 && (
          <EmptyPanel>You&rsquo;re not on any call. Accept one from Waiting.</EmptyPanel>
        )}

        {filter === 'done' && (
          <Stack gap={3}>
            <SectionLabel>Done today</SectionLabel>
            {doneCalls.length === 0 ? (
              <EmptyPanel>No calls answered yet this shift.</EmptyPanel>
            ) : (
              <Stack gap={3}>
                {[...doneCalls].reverse().map((c) => (
                  <DoneRow key={c.id} call={c} sec={secOf(c, nowMs)} label={tableLabelFor(c.tableId, labels)} />
                ))}
              </Stack>
            )}
          </Stack>
        )}

        <TodaySummary
          stats={[
            { value: String(doneCalls.length), label: 'answered today' },
            { value: avgResponse(calls), label: 'avg response' },
            { value: String(waiting.length), label: 'waiting now' },
          ]}
        />
            </Stack>
          )}
        </QueryState>
      </Stack>
    </WaiterShell>
  )
}

/** A call you've accepted: brand-bordered card with the on-it timer + mark-done / call-for-help.
 * Separate from the frozen `CallCard` (which is the waiting-state accept/pass card) per the
 * shared-vs-separate rule — the accepted state is a materially richer card, not more props. */
function MineCard({
  call,
  sec,
  tableNumber,
  onDone,
  onHelp,
}: Readonly<{ call: CallView; sec: number; tableNumber: string; onDone: () => void; onHelp: () => void }>) {
  return (
    <Box border="border-focus" radius="card" bg="panel" p={4}>
      <Stack gap={3}>
        <Row gap={3} align="start">
          <TableTile number={tableNumber} tone="brand" />
          <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
            <Text size="base" weight="semibold">
              {call.reasonLabel ?? 'Call'}
            </Text>
            <Text size="body-sm" tone="text-muted">
              {call.source === 'kitchen' ? 'From the kitchen' : call.source === 'staff' ? 'From a waiter' : 'From a guest'}
            </Text>
          </Stack>
          <Badge variant="brand" size="md">
            {`On it · ${clock(sec)}`}
          </Badge>
        </Row>
        {call.note && (
          <Box bg="page" radius="input" px={3} py={2}>
            <Text size="body-sm">{call.note}</Text>
          </Box>
        )}
        <Row gap={2}>
          <Button variant="secondary" size="sm" onClick={onHelp}>
            Call for help
          </Button>
          <Button variant="primary" size="sm" fullWidth onClick={onDone}>
            Mark as done
          </Button>
        </Row>
      </Stack>
    </Box>
  )
}

/** A completed call row in the Done tab. */
function DoneRow({ call, sec, label }: Readonly<{ call: CallView; sec: number; label: string }>) {
  return (
    <Box border="border" radius="card" bg="panel" px={4} py={3}>
      <Row gap={3} align="center">
        <Stack gap={1} style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" weight="semibold">
            {label} · {call.reasonLabel ?? 'Call'}
          </Text>
          <Text size="xs" tone="text-muted">
            {call.source === 'kitchen' ? 'From the kitchen' : call.source === 'staff' ? 'From a waiter' : 'From a guest'}
          </Text>
        </Stack>
        <Text size="sm" weight="medium" tone="text-muted">
          {call.status === 'cancelled' ? 'Cancelled' : `Done in ${clock(sec)}`}
        </Text>
      </Row>
    </Box>
  )
}
