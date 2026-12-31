import { useMemo, useState } from 'react'
import { formatMoneyWhole } from '@servd/core'
import {
  BalanceCard,
  Box,
  Button,
  Chart,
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
  useToast,
} from '@servd/ui'
import type { ChartPoint, DataTableColumn, FilterTab } from '@servd/ui'
import { ChevronDown, Copy, Store } from '@icons'
import { useDashboard } from './api/use-dashboard'
import { RestaurantStatusPill } from './parts/restaurant-status-pill'
import { restaurantsCsv, STATUS_FILTERS, type StatusFilter } from './parts/restaurant-helpers'
import type { DashboardView, RestaurantRow } from '../../api/types'

/**
 * Partner · Referrals dashboard.
 *
 * @route /
 *
 * The design (Figma 6237:17352): a short intro, three balance tiles (the first brand-filled with a
 * Request payout action), the referral-link row, an earnings-by-month chart, and the "Your
 * restaurants" table with status tabs, a CSV export, and its empty state. Zero Tailwind — composed
 * from @servd/ui.
 */
export function DashboardScreen() {
  const { toast } = useToast()
  const query = useDashboard()
  const link = query.data?.referralLink ?? ''

  return (
    <Stack gap={8}>
      <div>
        <Row gap={3} align="center">
          <Text as="h1" size="display" weight="medium">
            Referrals
          </Text>
          <Spacer grow />
          <DateRangePill label="December 2026" />
          <Button onClick={() => copyLink(link, toast)} disabled={!link}>
            Share link
          </Button>
        </Row>
        <Box style={{ height: 12 }} />
        <Text tone="text-muted">Restaurants you brought to Servd, and what you earn from them.</Text>
      </div>

      <QueryState query={query} skeleton={<DashboardSkeleton />}>
        {(data) => <DashboardContent data={data} onCopy={(l) => copyLink(l, toast)} />}
      </QueryState>
    </Stack>
  )
}

/** The date-range pill in the page header (static label for now — a month picker is a later step). */
function DateRangePill({ label }: { label: string }) {
  return (
    <Box style={{ padding: '9px 14px', display: 'inline-flex', alignItems: 'center', gap: 8 }} radius="pill" border="border">
      <Text size="sm" weight="medium">
        {label}
      </Text>
      <ChevronDown size={16} />
    </Box>
  )
}

function copyLink(link: string, toast: (m: string, t?: 'info' | 'success' | 'error') => void) {
  void navigator.clipboard?.writeText(link)
  toast('Referral link copied', 'info')
}

function DashboardContent({ data, onCopy }: { data: DashboardView; onCopy: (link: string) => void }) {
  const [filter, setFilter] = useState<StatusFilter>('all')

  const counts = useMemo(() => countByStatus(data.restaurants), [data.restaurants])
  const visible = useMemo(
    () => (filter === 'all' ? data.restaurants : data.restaurants.filter((r) => r.status === filter)),
    [data.restaurants, filter],
  )

  const tabs: FilterTab<StatusFilter>[] = STATUS_FILTERS.map((f) => ({ id: f.id, label: f.label, count: counts[f.id] }))

  const columns = useMemo<DataTableColumn<RestaurantRow>[]>(
    () => [
      {
        key: 'joined',
        header: 'Joined',
        cell: (r) => <Text tone="text-muted">{formatJoined(r.joinedAt)}</Text>,
      },
      { key: 'reference', header: 'Reference', cell: (r) => <Text tone="text-link">{r.reference}</Text> },
      {
        key: 'name',
        header: 'Restaurant',
        cardTitle: true,
        cell: (r) => <Text weight="medium">{r.name}</Text>,
      },
      { key: 'fees', header: 'Servd fees', cell: (r) => <Text tone="text-muted">{formatMoneyWhole(r.servdFees)}</Text> },
      {
        key: 'share',
        header: 'Your 20%',
        align: 'end',
        cell: (r) => <Text weight="medium">{formatMoneyWhole(r.yourShare)}</Text>,
      },
      { key: 'status', header: 'Status', cell: (r) => <RestaurantStatusPill status={r.status} /> },
    ],
    [],
  )

  const chartData: ChartPoint[] = data.monthlyEarnings.map((m) => ({
    label: monthLabel(m.month),
    value: Number(m.amount.amount) / 100,
  }))

  return (
    <Stack gap={8}>
      <Grid cols={3} gap={4}>
        <BalanceCard
          label="Available to withdraw"
          value={formatMoneyWhole(data.available)}
          hint="Your share, ready to send to your bank"
          action={
            <Button variant="secondary" size="sm">
              Request payout
            </Button>
          }
        />
        <StatCard label="Earned this month" value={formatMoneyWhole(data.earnedThisMonth)} meta="Your 20% share so far this month" />
        <StatCard
          label="Paid out so far"
          value={formatMoneyWhole(data.paidOut)}
          meta={data.paidOutCount === 1 ? '1 payout' : `${data.paidOutCount} payouts`}
        />
      </Grid>

      <Box style={{ padding: '14px 16px', background: 'var(--color-kbd-bg)' }} radius="card">
        <Row gap={3} align="center">
          <Stack gap={1}>
            <Text size="sm" weight="medium">
              {data.referralLink.replace(/^https?:\/\//, '')}
            </Text>
            <Text size="body-sm" tone="text-muted">
              Your referral link. Restaurants that sign up with it are added to your list.
            </Text>
          </Stack>
          <Spacer grow />
          <Button
            variant="secondary"
            leftIcon={<Copy size={16} />}
            onClick={() => onCopy(data.referralLink)}
            style={{ background: 'var(--color-panel)' }}
          >
            Copy link
          </Button>
        </Row>
      </Box>

      {chartData.length > 0 && (
        <Stack gap={3}>
          <Row align="center">
            <Text weight="semibold">Your earnings by month</Text>
            <Spacer grow />
            <Text size="sm" tone="text-muted">
              {formatMoneyWhole(data.lifetime)} earned in total
            </Text>
          </Row>
          <Chart
            type="bar"
            data={chartData}
            yAxis
            highlightIndex={chartData.length - 1}
            formatValue={(v) => `₦${Math.round(v / 1000)}k`}
            height={256}
          />
        </Stack>
      )}

      <Stack gap={3}>
        <Stack gap={1}>
          <Text as="h2" size="heading" weight="medium">
            Your restaurants
          </Text>
          <Text size="body-sm" tone="text-muted">
            Newest first. Select one to see its earnings.
          </Text>
        </Stack>

        {data.restaurants.length === 0 ? (
          <EmptyState
            icon={<Store size={20} />}
            title="No restaurants yet"
            message="Copy your link and send it to a restaurant. It shows up here once they sign up, and you earn 20% of Servd’s service fees from it for one year."
          />
        ) : (
          <Stack gap={3}>
            <Row align="center">
              <FilterTabs tabs={tabs} value={filter} onChange={(id) => setFilter(id)} label="Filter restaurants" />
              <Spacer grow />
              <Button variant="secondary" onClick={() => restaurantsCsv(data.restaurants)}>
                Download CSV
              </Button>
            </Row>
            <DataTable<RestaurantRow> columns={columns} rows={visible} rowKey={(r) => r.id} />
          </Stack>
        )}
      </Stack>
    </Stack>
  )
}

function DashboardSkeleton() {
  return (
    <Grid cols={3} gap={4}>
      <StatCard loading label="" value="" />
      <StatCard loading label="" value="" />
      <StatCard loading label="" value="" />
    </Grid>
  )
}

function countByStatus(rows: RestaurantRow[]): Record<StatusFilter, number> {
  const base: Record<StatusFilter, number> = { all: rows.length, 'setting-up': 0, 'on-trial': 0, active: 0, ended: 0 }
  for (const r of rows) base[r.status] += 1
  return base
}

function formatJoined(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })
}

function monthLabel(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', { month: 'short' })
}
