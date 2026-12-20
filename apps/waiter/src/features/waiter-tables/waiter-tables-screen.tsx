import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Badge,
  Box,
  Button,
  Drawer,
  Grid,
  Modal,
  QueryState,
  Row,
  Select,
  Skeleton,
  Stack,
  Text,
  useIsMobile,
  useToast,
} from '@servd/ui'
import { ApiError, ROUTES, formatMoney, resolveError } from '@servd/core'
import { WaiterShell } from '../../app/shell/waiter-shell'
import {
  useBranchId,
  useCalls,
  useFloor,
  useOrders,
  useRoster,
  useSessionActions,
  useTableLabels,
  useWaiterLiveSync,
} from '../../data/use-waiter'
import type { FloorTableRow, OrderView } from '../../data/types'
import { EmptyPanel, PageTitle, SectionLabel } from '../parts/waiter-parts'

/** The derived per-table row the screen renders. */
interface TableRow {
  tableId: string
  sessionId: string
  label: string
  ownerUserId: string | null
  ownerName: string | null
  seatedCount: number | null
  calling: boolean
  mine: boolean
  status: string
  meta: string
  tone: 'brand' | 'warning' | 'positive' | 'default'
  order: OrderView | null
}

const ME = 'usr_me'

/**
 * @figma-screen Waiter · Tables · Floor
 * @figma-node   2237:1076 (mobile) / 2247:1557 (web); detail 2237:1354 / 2247:1783; seat 2237:1592
 * @route /waiter/tables  (and /waiter/tables/:tableId — same component)
 *
 * The floor grid + table detail (seated-count stepper, open order, owner reassign, clear table) +
 * seat-walk-in sheet. Ported from the old `waiter-tables-screen.tsx`: GET floor/orders/calls/tables/
 * roster, POST session seated/assign/close. Detail is a right drawer on tablet+ and a bottom sheet
 * on phone (frozen Drawer), opened via /waiter/tables/:tableId.
 */
export function WaiterTablesScreen() {
  const { toast } = useToast()
  const navigate = useNavigate()
  const { tableId } = useParams<{ tableId?: string }>()
  const isMobile = useIsMobile()
  const branchId = useBranchId()
  const floorQ = useFloor(branchId)
  const ordersQ = useOrders(branchId)
  const callsQ = useCalls(branchId)
  const labelsQ = useTableLabels(branchId)
  const rosterQ = useRoster(branchId)
  const { setSeated, assign, close } = useSessionActions(branchId)
  useWaiterLiveSync(branchId)
  const [seatOpen, setSeatOpen] = useState(false)

  const floor = floorQ.data ?? []
  const orders = ordersQ.data ?? []
  const calls = callsQ.data ?? []
  const labels = labelsQ.data ?? []
  const colleagues = (rosterQ.data ?? []).map((r) => ({ userId: r.userId, name: r.name }))

  const ordersBySession = useMemo(() => {
    const map = new Map<string, OrderView>()
    for (const o of orders) {
      if (o.sessionId && o.status !== 'served' && o.status !== 'voided') map.set(o.sessionId, o)
    }
    return map
  }, [orders])

  const callingTableIds = useMemo(
    () => new Set(calls.filter((c) => c.status === 'waiting' || c.status === 'accepted').map((c) => c.tableId)),
    [calls],
  )

  const rows: TableRow[] = useMemo(
    () =>
      floor.map((f: FloorTableRow): TableRow => {
        const order = ordersBySession.get(f.sessionId) ?? null
        const mine = f.ownerUserId === ME
        const calling = callingTableIds.has(f.tableId)
        const label = labels.find((t) => t.id === f.tableId)?.label ?? `Table ${f.tableId.slice(0, 4)}`
        const ownerName = f.ownerUserId
          ? colleagues.find((c) => c.userId === f.ownerUserId)?.name ?? 'Someone else'
          : null
        const seatedNote =
          f.seatedCount != null ? `${f.seatedCount} guest${f.seatedCount === 1 ? '' : 's'}` : 'Seated'
        const status = calling
          ? 'Calling you'
          : order
            ? 'Active order'
            : mine
              ? "You're on it"
              : ownerName
                ? `${ownerName}'s table`
                : 'Open'
        const tone: TableRow['tone'] = calling
          ? 'warning'
          : order?.status === 'ready'
            ? 'positive'
            : mine
              ? 'brand'
              : 'default'
        const meta = order ? `${seatedNote} · Order ${order.ref} · ${formatMoney(order.total)}` : seatedNote
        return {
          tableId: f.tableId,
          sessionId: f.sessionId,
          label,
          ownerUserId: f.ownerUserId,
          ownerName,
          seatedCount: f.seatedCount,
          calling,
          mine,
          status,
          meta,
          tone,
          order,
        }
      }),
    [floor, ordersBySession, callingTableIds, labels, colleagues],
  )

  const selected = rows.find((r) => r.tableId === tableId) ?? null
  const mineCount = rows.filter((r) => r.mine).length

  function openTable(r: TableRow) {
    if (r.tableId === tableId) navigate(ROUTES.WAITER.TABLES.absPath)
    else navigate(ROUTES.WAITER.TABLE_DETAIL.absPath.replace(':tableId', r.tableId))
  }
  const closeDetail = () => navigate(ROUTES.WAITER.TABLES.absPath)

  function onSeated(sessionId: string, seatedCount: number | null) {
    setSeated.mutate(
      { sessionId, seatedCount },
      { onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not update.', 'error') },
    )
  }
  function onAssign(sessionId: string, ownerUserId: string | null) {
    assign.mutate(
      { sessionId, ownerUserId },
      {
        onSuccess: () =>
          toast(
            ownerUserId === ME ? "You're on this table now" : ownerUserId ? 'Table handed over' : 'Table unassigned',
            'success',
          ),
        onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not reassign.', 'error'),
      },
    )
  }
  function onClear(sessionId: string) {
    close.mutate(sessionId, {
      onSuccess: () => {
        toast('Table cleared', 'success')
        closeDetail()
      },
      onError: (e) => toast(e instanceof ApiError ? resolveError(e).message : 'Could not clear.', 'error'),
    })
  }

  return (
    <WaiterShell>
      <Stack gap={5}>
        <PageTitle
          title="Tables"
          subtitle={`${mineCount} table${mineCount === 1 ? '' : 's'} yours · ${rows.length} open`}
          trailing={
            <Button variant="primary" size="sm" onClick={() => setSeatOpen(true)}>
              Seat walk-in
            </Button>
          }
        />

        <QueryState
          query={floorQ}
          skeleton={
            <Grid cols={{ base: 2, md: 3, lg: 4 }} gap={3}>
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} height={120} width="100%" rounded="md" />
              ))}
            </Grid>
          }
        >
          {() =>
            rows.length === 0 ? (
              <EmptyPanel>No tables are open right now.</EmptyPanel>
            ) : (
              <Stack gap={3}>
                <SectionLabel>{`Open tables · ${rows.length}`}</SectionLabel>
                <Grid cols={{ base: 2, md: 3, lg: 4 }} gap={3}>
                  {rows.map((r) => (
                    <TableCard key={r.tableId} row={r} selected={r.tableId === tableId} onOpen={() => openTable(r)} />
                  ))}
                </Grid>
              </Stack>
            )
          }
        </QueryState>
      </Stack>

      {/* Table detail: right drawer on tablet+, bottom sheet on phone. */}
      <Drawer
        open={!!selected}
        direction={isMobile ? 'bottom' : 'right'}
        size="md"
        title={selected?.label ?? 'Table'}
        onClose={closeDetail}
      >
        {selected && (
          <TableDetail
            row={selected}
            colleagues={colleagues}
            onSeated={(n) => onSeated(selected.sessionId, n)}
            onAssign={(id) => onAssign(selected.sessionId, id)}
            onClear={() => onClear(selected.sessionId)}
          />
        )}
      </Drawer>

      <SeatDialog
        open={seatOpen}
        onClose={() => setSeatOpen(false)}
        onConfirm={(guests) => {
          setSeatOpen(false)
          toast(
            `Noted — ${guests} ${guests === 1 ? 'guest' : 'guests'}. Ask a manager to open the table, then claim it here.`,
            'info',
          )
        }}
      />
    </WaiterShell>
  )
}

const TONE_VARIANT: Record<TableRow['tone'], 'brand' | 'warning' | 'positive' | 'default'> = {
  brand: 'brand',
  warning: 'warning',
  positive: 'positive',
  default: 'default',
}

function TableCard({ row, selected, onOpen }: Readonly<{ row: TableRow; selected: boolean; onOpen: () => void }>) {
  const border = row.calling ? 'border-focus' : row.mine ? 'border-strong' : 'border'
  return (
    <Box
      as="button"
      onClick={onOpen}
      aria-current={selected ? 'true' : undefined}
      border={border}
      radius="card"
      bg="panel"
      p={3}
      style={{ textAlign: 'left', minHeight: 92 }}
    >
      <Stack gap={2} align="stretch">
        <Row gap={2} align="center" justify="between">
          <Text size="base" weight="semibold">
            {row.label}
          </Text>
          {row.calling && (
            <Text size="xs" weight="semibold" tone="text-danger">
              Calling
            </Text>
          )}
        </Row>
        <Row>
          <Badge variant={TONE_VARIANT[row.tone]} size="sm">
            {row.status}
          </Badge>
        </Row>
        <Text size="xs" tone="text-muted" truncate>
          {row.meta}
        </Text>
      </Stack>
    </Box>
  )
}

function TableDetail({
  row,
  colleagues,
  onSeated,
  onAssign,
  onClear,
}: Readonly<{
  row: TableRow
  colleagues: { userId: string; name: string }[]
  onSeated: (n: number | null) => void
  onAssign: (ownerUserId: string | null) => void
  onClear: () => void
}>) {
  const seated = row.seatedCount ?? 0
  return (
    <Stack gap={4}>
      <Text size="body-sm" tone="text-muted">
        {row.meta}
      </Text>

      <Box bg="page" radius="input" px={4} py={3}>
        <Row gap={3} align="center" justify="between">
          <Text size="body-sm">Guests seated</Text>
          <Row gap={3} align="center">
            <Button variant="secondary" size="sm" onClick={() => onSeated(Math.max(0, seated - 1))} aria-label="Fewer guests">
              −
            </Button>
            <Text size="sm" weight="semibold">
              {seated}
            </Text>
            <Button variant="secondary" size="sm" onClick={() => onSeated(seated + 1)} aria-label="More guests">
              +
            </Button>
          </Row>
        </Row>
      </Box>

      {row.order ? (
        <Box border="border" radius="card" style={{ overflow: 'hidden' }}>
          <Box bg="page" px={4} py={3}>
            <Row gap={2} align="center" justify="between">
              <Text size="body-sm" weight="semibold">
                Order {row.order.ref}
              </Text>
              <Text size="body-sm" weight="semibold">
                {formatMoney(row.order.total)}
              </Text>
            </Row>
          </Box>
          <Stack>
            {row.order.lines.map((l) => (
              <Box key={l.id} border="border" px={4} py={3} style={{ borderWidth: 0, borderTopWidth: 1 }}>
                <Row gap={2} align="center">
                  <Text size="body-sm" weight="semibold" tone="text-muted">
                    {l.qty}×
                  </Text>
                  <Text size="sm" weight="medium" truncate>
                    {l.itemName}
                  </Text>
                </Row>
              </Box>
            ))}
          </Stack>
        </Box>
      ) : (
        <EmptyPanel>No open order on this table right now.</EmptyPanel>
      )}

      <Stack gap={2}>
        <Text size="xs" weight="medium" tone="text-muted">
          Owned by
        </Text>
        <Select value={row.ownerUserId ?? ''} onChange={(e) => onAssign(e.target.value || null)}>
          <option value="">Unassigned</option>
          {colleagues.map((c) => (
            <option key={c.userId} value={c.userId}>
              {c.name}
            </option>
          ))}
        </Select>
      </Stack>

      <Button variant="primary" size="md" fullWidth onClick={onClear}>
        Clear table
      </Button>
    </Stack>
  )
}

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6]

function SeatDialog({
  open,
  onClose,
  onConfirm,
}: Readonly<{ open: boolean; onClose: () => void; onConfirm: (guests: number) => void }>) {
  const [guests, setGuests] = useState(3)
  return (
    <Modal open={open} onClose={onClose} title="Seat walk-in guests">
      <Stack gap={4}>
        <Text size="sm" weight="medium">
          How many guests?
        </Text>
        <Row gap={2}>
          {GUEST_OPTIONS.map((n) => (
            <Button
              key={n}
              variant={guests === n ? 'primary' : 'secondary'}
              size="sm"
              fullWidth
              onClick={() => setGuests(n)}
            >
              {n === 6 ? '6+' : String(n)}
            </Button>
          ))}
        </Row>
        <Box bg="page" radius="input" px={4} py={3}>
          <Text size="body-sm" tone="text-muted">
            Seating a new walk-in needs a manager or owner to open the table. Once it&rsquo;s open it&rsquo;ll show up
            on your floor and you can claim it and set the guest count yourself.
          </Text>
        </Box>
        <Row gap={2} justify="end">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={() => onConfirm(guests)}>
            Got it
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
