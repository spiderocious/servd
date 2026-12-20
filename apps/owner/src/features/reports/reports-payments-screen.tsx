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
import { Search } from '@icons'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { ReportSkeleton } from './widgets/report-skeleton'
import { MethodCard } from './widgets/method-card'
import { usePayments, useOrdersReport } from './api/use-reports'
import type { OrderRow, ReportRange } from './types/reports'

type MethodFilter = 'all' | 'card' | 'transfer' | 'ussd' | 'cash'

const METHOD_FILTERS = [
  { value: 'all' as const, label: 'All' },
  { value: 'card' as const, label: 'Card' },
  { value: 'transfer' as const, label: 'Transfer' },
  { value: 'ussd' as const, label: 'USSD' },
  { value: 'cash' as const, label: 'Cash' },
]

type PayStatus = 'Successful' | 'Refunded' | 'Failed · retried'

/** A recent-payment row (sample — the reports backend returns method totals, not individual txns). */
interface PaymentRow {
  id: string
  time: string
  order: string
  method: string
  methodKey: MethodFilter
  reference: string
  amount: OrderRow['total']
  status: PayStatus
}

const STATUS_TONE: Record<PayStatus, BadgeProps['variant']> = {
  Successful: 'positive',
  Refunded: 'negative',
  'Failed · retried': 'warning',
}

const COLUMNS: DataTableColumn<PaymentRow>[] = [
  { key: 'time', header: 'Time', cell: (r) => r.time, cardTitle: true },
  { key: 'order', header: 'Order', cell: (r) => <Text tone="text-link">#{r.order}</Text> },
  { key: 'method', header: 'Method', cell: (r) => r.method },
  { key: 'reference', header: 'Reference', cell: (r) => r.reference || '—' },
  { key: 'amount', header: 'Amount', align: 'end', cell: (r) => formatMoney(r.amount) },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => <Badge variant={STATUS_TONE[r.status]}>{r.status}</Badge>,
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
 * real /owner/reports/payments totals, then a filterable "Recent payments" list. The itemized per-txn
 * list has no backend yet (reports returns method totals only), so the rows are sample data derived
 * from the orders report — matched to Figma visually, flagged in FIGMA-PASS-2.md (NOTE-23 / FLAG-21).
 */
export function ReportsPaymentsScreen() {
  const [range, setRange] = useState<ReportRange>('7d')
  const [method, setMethod] = useState<MethodFilter>('all')
  const [query, setQuery] = useState('')
  const isPhone = useBreakpoint() === 'base'
  const paymentsQ = usePayments(range)
  const ordersQ = useOrdersReport(range)
  const slices = paymentsQ.data ?? []
  const totalMinor = slices.reduce((sum, s) => sum + Number(s.amount.amount), 0)

  // Sample recent-payment rows derived from the per-order archive (which already carries id/date/total/
  // payment). Reference + status are synthesised deterministically to match Figma's recent-payments list.
  const payments: PaymentRow[] = useMemo(() => {
    const rows = ordersQ.data?.rows ?? []
    return rows.map((o, i) => {
      const methodKey = methodKeyFor(o.payment)
      return {
        id: `${o.id}-${i}`,
        time: o.date,
        order: o.id,
        method: methodLabel(o.payment, i),
        methodKey,
        reference: methodKey === 'cash' ? '' : `${o.id.replace('SV-', 'SV-PAY-')}${refSuffix(i)}`,
        amount: o.total,
        status: statusFor(i),
      }
    })
  }, [ordersQ.data?.rows])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return payments.filter(
      (p) =>
        (method === 'all' || p.methodKey === method) &&
        (!q || `${p.order} ${p.reference} ${p.method}`.toLowerCase().includes(q)),
    )
  }, [payments, method, query])

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Sales by payment method"
        description="How guests paid, what each method cost you in fees, and what reached your bank."
        range={range}
        onRange={setRange}
      />

      <QueryState
        query={paymentsQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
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

function methodKeyFor(payment: string): MethodFilter {
  const p = payment.toLowerCase()
  if (p.includes('card')) return 'card'
  if (p.includes('transfer') || p.includes('bank')) return 'transfer'
  if (p.includes('ussd')) return 'ussd'
  if (p.includes('cash')) return 'cash'
  return 'all'
}

/** A fuller method label with a masked account/last-four, to match Figma ("Card ·· 4417"). */
function methodLabel(payment: string, i: number): string {
  const key = methodKeyFor(payment)
  if (key === 'card') return `Card ·· ${4000 + ((i * 417) % 6000)}`
  if (key === 'transfer') return 'Bank transfer · GTBank'
  if (key === 'ussd') return 'USSD · *737#'
  return 'Cash'
}

function refSuffix(i: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'
  let out = ''
  let n = (i + 7) * 2654435761
  for (let k = 0; k < 4; k++) {
    out += chars[Math.abs(n) % chars.length]
    n = Math.floor(n / chars.length)
  }
  return out
}

/** Mostly Successful, with the occasional Refunded / Failed·retried to mirror Figma's status mix. */
function statusFor(i: number): PayStatus {
  if (i === 3) return 'Refunded'
  if (i === 11) return 'Failed · retried'
  return 'Successful'
}
