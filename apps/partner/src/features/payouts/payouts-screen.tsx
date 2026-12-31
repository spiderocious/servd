import { useMemo, useState } from 'react'
import { formatMoneyWhole } from '@servd/core'
import {
  BalanceCard,
  Box,
  Button,
  DataTable,
  EmptyState,
  FilterTabs,
  Grid,
  QueryState,
  Row,
  Spacer,
  StatCard,
  Stack,
  Text,
} from '@servd/ui'
import type { DataTableColumn, FilterTab } from '@servd/ui'
import { Banknote, ChevronDown } from '@icons'
import { useDashboard } from '../dashboard/api/use-dashboard'
import { usePayouts, usePayoutAccounts, useAutoPayout } from './api/use-payouts'
import { PayoutStatusPill } from './parts/payout-status-pill'
import { RequestPayoutModal } from './parts/request-payout-modal'
import { AutoPayoutBanner } from './parts/auto-payout-banner'
import { payoutsCsv, PAYOUT_FILTERS, type PayoutFilter } from './parts/payout-helpers'
import type { PayoutRow } from '../../api/types'

/**
 * Partner · Payouts.
 *
 * @route /payouts
 *
 * Design (Figma 6238:18082): the three balance tiles (shared with the dashboard), an automatic-payout
 * banner, and the payout history — status tabs, CSV, a six-column table. The request-payout flow
 * (amount → PIN → sent) is a modal opened from the header and the Available tile. Account management
 * lives in Settings. Zero Tailwind.
 */
export function PayoutsScreen() {
  const dashboardQ = useDashboard()
  const payoutsQ = usePayouts()
  const accountsQ = usePayoutAccounts()
  const autoQ = useAutoPayout()
  const [requestOpen, setRequestOpen] = useState(false)
  const [filter, setFilter] = useState<PayoutFilter>('all')

  const accounts = accountsQ.data ?? []
  const defaultAccount = accounts.find((a) => a.isDefault) ?? accounts[0]

  const columns = useMemo<DataTableColumn<PayoutRow>[]>(
    () => [
      { key: 'date', header: 'Requested', cell: (p) => <Text tone="text-muted">{formatDate(p.createdAt)}</Text> },
      { key: 'reference', header: 'Reference', cell: (p) => <Text tone="text-link">{p.reference}</Text> },
      { key: 'account', header: 'To account', cardTitle: true, cell: (p) => <Text weight="medium">{p.toAccount || '—'}</Text> },
      { key: 'earned', header: 'Earned in', cell: (p) => <Text tone="text-muted">{p.earnedIn}</Text> },
      { key: 'amount', header: 'Amount', align: 'end', cell: (p) => <Text weight="medium">{formatMoneyWhole(p.amount)}</Text> },
      { key: 'status', header: 'Status', cell: (p) => <PayoutStatusPill status={p.status} /> },
    ],
    [],
  )

  const rows = payoutsQ.data ?? []
  const counts = useMemo(() => countByStatus(rows), [rows])
  const visible = useMemo(() => (filter === 'all' ? rows : rows.filter((p) => mapFilter(p.status) === filter)), [rows, filter])
  const tabs: FilterTab<PayoutFilter>[] = PAYOUT_FILTERS.map((f) => ({ id: f.id, label: f.label, count: counts[f.id] }))

  return (
    <Stack gap={6}>
      <div>
        <Row gap={3} align="center">
          <Text as="h1" size="display" weight="medium">
            Payouts
          </Text>
          <Spacer grow />
          <Box style={{ padding: '9px 14px', display: 'inline-flex', alignItems: 'center', gap: 8 }} radius="pill" border="border">
            <Text size="sm" weight="medium">
              December 2026
            </Text>
            <ChevronDown size={16} />
          </Box>
          <Button onClick={() => setRequestOpen(true)}>Request payout</Button>
        </Row>
        <Box style={{ height: 12 }} />
        <Text tone="text-muted">Money you can withdraw, and every payout sent to your bank.</Text>
      </div>

      <QueryState query={dashboardQ} skeleton={<BalancesSkeleton />}>
        {(data) => (
          <Grid cols={3} gap={4}>
            <BalanceCard
              label="Available to withdraw"
              value={formatMoneyWhole(data.available)}
              hint="Your share, ready to send to your bank"
              action={
                <Button variant="secondary" size="sm" onClick={() => setRequestOpen(true)}>
                  Request payout
                </Button>
              }
            />
            <StatCard label="Earned this month" value={formatMoneyWhole(data.earnedThisMonth)} meta="Available on the 1st of next month" />
            <StatCard
              label="Paid out so far"
              value={formatMoneyWhole(data.paidOut)}
              meta={data.paidOutCount === 1 ? '1 payout' : `${data.paidOutCount} payouts`}
            />
          </Grid>
        )}
      </QueryState>

      <AutoPayoutBanner auto={autoQ.data} account={defaultAccount} />

      <Stack gap={3}>
        <Stack gap={1}>
          <Text as="h2" size="heading" weight="medium">
            Payout history
          </Text>
          <Text size="body-sm" tone="text-muted">
            Each month’s earnings become available on the 1st of the next month.
          </Text>
        </Stack>

        <QueryState
          query={payoutsQ}
          skeleton={<DataTable<PayoutRow> columns={columns} rows={[]} rowKey={(p) => p.id} loading />}
          empty={<EmptyState icon={<Banknote size={20} />} title="No payouts yet" message="Request a payout when you have a balance, or turn on automatic payouts. Each one shows here." />}
          isEmpty={(p: PayoutRow[]) => p.length === 0}
        >
          {() => (
            <Stack gap={3}>
              <Row align="center">
                <FilterTabs tabs={tabs} value={filter} onChange={(id) => setFilter(id)} label="Filter payouts" />
                <Spacer grow />
                <Button variant="secondary" onClick={() => payoutsCsv(rows)}>
                  Download CSV
                </Button>
              </Row>
              <DataTable<PayoutRow> columns={columns} rows={visible} rowKey={(p) => p.id} />
            </Stack>
          )}
        </QueryState>
      </Stack>

      <RequestPayoutModal open={requestOpen} onClose={() => setRequestOpen(false)} defaultAccount={defaultAccount} />
    </Stack>
  )
}

function BalancesSkeleton() {
  return (
    <Grid cols={3} gap={4}>
      <StatCard loading label="" value="" />
      <StatCard loading label="" value="" />
      <StatCard loading label="" value="" />
    </Grid>
  )
}

function mapFilter(status: PayoutRow['status']): PayoutFilter {
  if (status === 'completed') return 'paid'
  if (status === 'failed') return 'failed'
  return 'processing'
}

function countByStatus(rows: PayoutRow[]): Record<PayoutFilter, number> {
  const base: Record<PayoutFilter, number> = { all: rows.length, processing: 0, paid: 0, failed: 0 }
  for (const p of rows) base[mapFilter(p.status)] += 1
  return base
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}
