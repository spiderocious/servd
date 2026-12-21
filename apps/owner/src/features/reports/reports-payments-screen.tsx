import { useMemo, useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Badge,
  Box,
  DataTable,
  EmptyState,
  Grid,
  Input,
  QueryState,
  Row,
  SegmentedControl,
  Spacer,
  Stack,
  Text,
  useBreakpoint,
} from '@servd/ui'
import type { BadgeProps, DataTableColumn } from '@servd/ui'
import { Search, CreditCard } from '@icons'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { ReportSkeleton } from './widgets/report-skeleton'
import { MethodCard } from './widgets/method-card'
import { usePayments, usePaymentItems } from './api/use-reports'
import type { PaymentItem, ReportRange } from './types/reports'

type MethodFilter = 'all' | 'card' | 'transfer' | 'ussd' | 'cash'

const METHOD_FILTERS = [
  { value: 'all' as const, label: 'All' },
  { value: 'card' as const, label: 'Card' },
  { value: 'transfer' as const, label: 'Transfer' },
  { value: 'ussd' as const, label: 'USSD' },
  { value: 'cash' as const, label: 'Cash' },
]

/** The payment's own `method` string → one of the filter buckets. */
function methodFilterFor(method: string): MethodFilter {
  const p = method.toLowerCase()
  if (p.includes('card')) return 'card'
  if (p.includes('transfer') || p.includes('bank')) return 'transfer'
  if (p.includes('ussd')) return 'ussd'
  if (p.includes('cash')) return 'cash'
  return 'all'
}

/** Payment status → badge tone (same mapping as the Sales-by-order screen). */
function statusTone(status: string): BadgeProps['variant'] {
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

/** A short, local settled (or created) time for a payment. */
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
  { key: 'time', header: 'Time', cell: (r) => when(r), cardTitle: true },
  {
    key: 'order',
    header: 'Order',
    cell: (r) => <Text tone="text-link">{r.orderRef ?? r.ref}</Text>,
  },
  { key: 'method', header: 'Method', cell: (r) => r.methodLabel },
  { key: 'reference', header: 'Reference', cell: (r) => r.ref || '—' },
  { key: 'amount', header: 'Amount', align: 'end', cell: (r) => formatMoney(r.amount) },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => <Badge variant={statusTone(r.status)}>{r.status}</Badge>,
  },
]

/**
 * @figma-screen Owner · Reports · Sales by payment method
 * @figma-node   206:55178
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=206-55178
 * @figma-verified 2026-12-19
 * @route /owner/reports/payments
 *
 * Payments report: one share card per method (amount, share, payments·fees, a share meter) from the
 * real /owner/reports/payments totals, then a filterable "Recent payments" list backed by the REAL
 * itemized payments history (GET /owner/reports/payments/items, #18 — the same source as Sales-by-order).
 * Rewired 2026-12-21: the list previously derived synthetic refs/statuses from the never-built
 * /reports/orders endpoint (a live 404 → "Not found" toast); both the fabrication and the dead call are gone.
 */
export function ReportsPaymentsScreen() {
  const [range, setRange] = useState<ReportRange>('7d')
  const [method, setMethod] = useState<MethodFilter>('all')
  const [query, setQuery] = useState('')
  const isPhone = useBreakpoint() === 'base'
  const paymentsQ = usePayments(range)
  const itemsQ = usePaymentItems(range)
  const slices = paymentsQ.data ?? []
  const totalMinor = slices.reduce((sum, s) => sum + Number(s.amount.amount), 0)

  // The REAL itemized payments history (#18) — the same source as the Sales-by-order screen. Filtered
  // by method bucket + a free-text search over order/payment ref. No synthesised refs or statuses.
  const visible = useMemo(() => {
    const all = itemsQ.data ?? []
    const q = query.trim().toLowerCase()
    return all.filter(
      (p) =>
        (method === 'all' || methodFilterFor(p.method) === method) &&
        (!q || `${p.orderRef ?? ''} ${p.ref} ${p.methodLabel}`.toLowerCase().includes(q)),
    )
  }, [itemsQ.data, method, query])

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Sales by payment method"
        description="How guests paid, what each method cost you in fees, and what reached your bank."
        range={range}
        onRange={setRange}
        exportKind="payments"
      />

      <QueryState
        query={paymentsQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
            icon={<CreditCard size={24} />}
            title="No paid orders in this period yet"
            message="Once guests pay, the breakdown by payment method will appear here."
          />
        }
      >
        {() => (
          <Stack gap={6}>
          {/* MethodCards carry a 2xl ₦ value + a payments·fees line; phone is 1-up so neither
             clips, tablet 2-up, lg restores the Figma 4-up. */}
          <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={3}>
            {slices.map((s) => (
              <MethodCard key={s.method} slice={s} totalMinor={totalMinor} />
            ))}
          </Grid>

          {isPhone ? (
            // Phone: title, the method toggle, then a full-width search, each on its own row.
            <Stack gap={3}>
              <Stack gap={1}>
                <Text as="h2" size="xl" weight="medium">
                  Recent payments
                </Text>
                <Text size="sm" tone="text-muted">
                  Newest first
                </Text>
              </Stack>
              <SegmentedControl
                label="Payment method"
                options={METHOD_FILTERS}
                value={method}
                onChange={setMethod}
                size="sm"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reference"
                aria-label="Search reference"
                leftElement={<Search size={16} />}
              />
            </Stack>
          ) : (
            <Row gap={4} align="end">
              <Stack gap={1}>
                <Text as="h2" size="xl" weight="medium">
                  Recent payments
                </Text>
                <Text size="sm" tone="text-muted">
                  Newest first
                </Text>
              </Stack>
              <Spacer grow />
              <SegmentedControl
                label="Payment method"
                options={METHOD_FILTERS}
                value={method}
                onChange={setMethod}
                size="sm"
              />
              <Box style={{ width: 220 }}>
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search reference"
                  aria-label="Search reference"
                  leftElement={<Search size={16} />}
                />
              </Box>
            </Row>
          )}

          <DataTable
            label="Recent payments"
            columns={COLUMNS}
            rows={visible}
            rowKey={(r) => r.id}
            emptyState={
              <Box py={8}>
                <Text tone="text-muted" align="center">
                  No payments match that filter.
                </Text>
              </Box>
            }
          />
          </Stack>
        )}
      </QueryState>
    </Stack>
  )
}

