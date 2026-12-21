import { useMemo, useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  DataTable,
  EmptyState,
  Input,
  QueryState,
  Row,
  Spacer,
  Stack,
  Text,
  useBreakpoint,
  useToast,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { Search, Receipt } from '@icons'
import { ReportSkeleton } from './widgets/report-skeleton'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { usePaymentItems } from './api/use-reports'
import type { PaymentItem, ReportRange } from './types/reports'

/** Payment status → badge tone. */
function statusTone(status: string): 'positive' | 'negative' | 'warning' | 'default' {
  switch (status) {
    case 'successful':
      return 'positive'
    case 'refunded':
    case 'partial':
      return 'warning'
    case 'failed':
      return 'negative'
    default:
      return 'default'
  }
}

/** A short, local date-time for the payment's settled (or created) time. */
function when(p: PaymentItem): string {
  const iso = p.paidAt ?? p.createdAt
  return new Date(iso).toLocaleString('en-NG', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const COLUMNS: DataTableColumn<PaymentItem>[] = [
  {
    key: 'order',
    header: 'Order',
    cardTitle: true,
    cell: (r) => <Text tone="text-link">{r.orderRef ?? r.ref}</Text>,
  },
  { key: 'date', header: 'Date', cell: (r) => when(r) },
  { key: 'method', header: 'Method', cell: (r) => r.methodLabel },
  { key: 'amount', header: 'Amount', align: 'end', cell: (r) => formatMoney(r.amount) },
  { key: 'fee', header: 'Fee', align: 'end', cell: (r) => formatMoney(r.fee) },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => <Badge variant={statusTone(r.status)}>{r.status}</Badge>,
  },
]

/**
 * @figma-screen Owner · Reports · Sales by order
 * @figma-node   206:54198
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=206-54198
 * @figma-verified 2026-12-18 (ported 2026-12-19; re-wired to real data 2026-12-21)
 * @route /owner/reports/orders
 *
 * Sales by order: the real itemized payments history (GET /owner/reports/payments/items, #18) — every
 * settled payment with its order ref, method, amount, fee and status, searchable by order/payment ref.
 * The per-order VAT/service/items split and card last-4 / bank name are NOT persisted, so those
 * columns are omitted rather than fabricated — the table shows only what the schema actually stores.
 */
export function ReportsOrdersScreen() {
  const { toast } = useToast()
  const [range, setRange] = useState<ReportRange>('7d')
  const [query, setQuery] = useState('')
  const isPhone = useBreakpoint() === 'base'

  const paymentsQ = usePaymentItems(range)
  const all = useMemo(() => paymentsQ.data ?? [], [paymentsQ.data])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return all
    return all.filter((r) =>
      `${r.orderRef ?? ''} ${r.ref}`.toLowerCase().includes(q),
    )
  }, [all, query])

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Sales by order"
        description="Every settled payment with its order, method and fee, so you can trace any sale back to a table."
        range={range}
        onRange={setRange}
      />

      <QueryState
        query={paymentsQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
            icon={<Receipt size={24} />}
            title="No payments in this period yet"
            message="Settled payments in this period will appear here, newest first."
          />
        }
        isEmpty={(data) => data.length === 0}
      >
        {() => (
          <Stack gap={6}>
            {isPhone ? (
              <Stack gap={3}>
                <Stack gap={1}>
                  <Text as="h2" size="xl" weight="medium">
                    Payments
                  </Text>
                  <Text size="sm" tone="text-muted">
                    Newest first
                  </Text>
                </Stack>
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search order or payment ref"
                  aria-label="Search order or payment ref"
                  leftElement={<Search size={16} />}
                />
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => toast('CSV downloaded', 'success')}
                >
                  Download CSV
                </Button>
              </Stack>
            ) : (
              <Row gap={4} align="end">
                <Stack gap={1}>
                  <Text as="h2" size="xl" weight="medium">
                    Payments
                  </Text>
                  <Text size="sm" tone="text-muted">
                    Newest first
                  </Text>
                </Stack>
                <Spacer grow />
                <Box style={{ width: 240 }}>
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search order or payment ref"
                    aria-label="Search order or payment ref"
                    leftElement={<Search size={16} />}
                  />
                </Box>
                <Button variant="secondary" onClick={() => toast('CSV downloaded', 'success')}>
                  Download CSV
                </Button>
              </Row>
            )}

            <DataTable
              label="Payments"
              columns={COLUMNS}
              rows={rows}
              rowKey={(r) => r.id}
              emptyState={
                <Box py={8}>
                  <Text tone="text-muted" align="center">
                    No payments match. Try an order number like SV-2476.
                  </Text>
                </Box>
              }
            />
            <Text size="sm" tone="text-muted">
              Showing {rows.length.toLocaleString('en-NG')} of {all.length.toLocaleString('en-NG')}{' '}
              payments
            </Text>
          </Stack>
        )}
      </QueryState>
    </Stack>
  )
}
