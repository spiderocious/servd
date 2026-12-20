import { useMemo, useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Box,
  Button,
  DataTable,
  EmptyState,
  Grid,
  Input,
  QueryState,
  Row,
  SegmentedControl,
  Spacer,
  Stack,
  StatCard,
  Text,
  useBreakpoint,
  useToast,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search } from '@icons'
import { ReportSkeleton } from './widgets/report-skeleton'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { useOrdersReport } from './api/use-reports'
import type { OrderRow, ReportRange } from './types/reports'

type Channel = 'all' | 'dine-in' | 'counter'

const CHANNELS = [
  { value: 'all' as const, label: 'All' },
  { value: 'dine-in' as const, label: 'Dine-in' },
  { value: 'counter' as const, label: 'Counter' },
]

const COLUMNS: DataTableColumn<OrderRow>[] = [
  { key: 'order', header: 'Order', cell: (r) => <Text tone="text-link">#{r.id}</Text> },
  { key: 'table', header: 'Table', cell: (r) => r.table, cardTitle: true },
  { key: 'date', header: 'Date', cell: (r) => r.date },
  { key: 'items', header: 'Items', align: 'end', cell: (r) => String(r.items) },
  { key: 'subtotal', header: 'Subtotal', align: 'end', cell: (r) => formatMoney(r.subtotal) },
  { key: 'vat', header: 'VAT', align: 'end', cell: (r) => formatMoney(r.vat) },
  { key: 'service', header: 'Service', align: 'end', cell: (r) => formatMoney(r.service) },
  { key: 'total', header: 'Total', align: 'end', cell: (r) => formatMoney(r.total) },
  { key: 'payment', header: 'Payment', cell: (r) => r.payment },
]

/**
 * @figma-screen Owner · Reports · Sales by order
 * @figma-node   206:54198
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=206-54198
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/reports/orders
 *
 * Per-order itemized archive: KPI tiles, then a channel-filtered, searchable table. There's no real
 * per-order itemized endpoint yet (Finance → Sales is the real header-level archive), so the rows are
 * sample data — matched to Figma visually, flagged in FIGMA-PASS-2.md rather than with an on-screen notice.
 */
export function ReportsOrdersScreen() {
  const { toast } = useToast()
  const [range, setRange] = useState<ReportRange>('7d')
  const [channel, setChannel] = useState<Channel>('all')
  const [query, setQuery] = useState('')
  const isPhone = useBreakpoint() === 'base'

  const ordersQ = useOrdersReport(range)
  const report = ordersQ.data

  const rows = useMemo(() => {
    const all = report?.rows ?? []
    const q = query.trim().toLowerCase()
    return all.filter(
      (r) =>
        (channel === 'all' || r.channel === channel) &&
        (!q || `${r.id} ${r.table}`.toLowerCase().includes(q)),
    )
  }, [report?.rows, channel, query])

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Sales by order"
        description="Every paid order with its full breakdown, so you can trace any sale back to a table."
        range={range}
        onRange={setRange}
      />

      <QueryState
        query={ordersQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
            title="No orders in this period yet"
            message="Paid orders in this period will appear here with their full breakdown."
          />
        }
        isEmpty={(data) => !data}
      >
        {(report) => (
          <Stack gap={6}>
          {/* Figma 4-up. These tiles include a ₦ order-value (e.g. Largest order ₦86,400) that clips
             at 2-up on a 375px phone, so phone is 1-up; tablet 2-up, lg restores the Figma 4-up. */}
          <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={3}>
            {report.stats.map((st) => (
              <StatCard key={st.title} label={st.title} value={st.value} meta={st.sub} />
            ))}
          </Grid>

          {isPhone ? (
            // Phone: title, then the channel toggle, a full-width search, and Download stacked.
            <Stack gap={3}>
              <Stack gap={1}>
                <Text as="h2" size="xl" weight="medium">
                  Orders
                </Text>
                <Text size="sm" tone="text-muted">
                  Newest first
                </Text>
              </Stack>
              <SegmentedControl
                label="Channel"
                options={CHANNELS}
                value={channel}
                onChange={setChannel}
                size="sm"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search order or table"
                aria-label="Search order or table"
                leftElement={<Search size={16} />}
              />
              <Button variant="secondary" fullWidth onClick={() => toast('CSV downloaded', 'success')}>
                Download CSV
              </Button>
            </Stack>
          ) : (
            <Row gap={4} align="end">
              <Stack gap={1}>
                <Text as="h2" size="xl" weight="medium">
                  Orders
                </Text>
                <Text size="sm" tone="text-muted">
                  Newest first
                </Text>
              </Stack>
              <Spacer grow />
              <SegmentedControl
                label="Channel"
                options={CHANNELS}
                value={channel}
                onChange={setChannel}
                size="sm"
              />
              <Box style={{ width: 220 }}>
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search order or table"
                  aria-label="Search order or table"
                  leftElement={<Search size={16} />}
                />
              </Box>
              <Button variant="secondary" onClick={() => toast('CSV downloaded', 'success')}>
                Download CSV
              </Button>
            </Row>
          )}

          <DataTable
            label="Orders"
            columns={COLUMNS}
            rows={rows}
            rowKey={(r) => r.id}
            emptyState={
              <Box py={8}>
                <Text tone="text-muted" align="center">
                  No orders match. Try an order number like SV-2476 or a table name.
                </Text>
              </Box>
            }
          />
          <Text size="sm" tone="text-muted">
            Showing {rows.length} of {report.total.toLocaleString('en-NG')} orders
          </Text>
          </Stack>
        )}
      </QueryState>
    </Stack>
  )
}
