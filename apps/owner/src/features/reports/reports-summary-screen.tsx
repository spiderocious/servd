import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatMoney, formatMoneyWhole, ROUTES } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  Chart,
  DataTable,
  DeltaChip,
  EmptyState,
  Grid,
  QueryState,
  Row,
  Spacer,
  Stack,
  StatCard,
  Text,
  useBreakpoint,
} from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { BarChart2 } from '@icons'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { ReportSkeleton } from './widgets/report-skeleton'
import { usePrepTime, useSales, useSalesItems, useSummaryCompare } from './api/use-reports'
import { fmtSeconds } from './widgets/call-breakdown'
import type { ItemSales, ReportRange, SalesPoint, SummaryDelta } from './types/reports'

const DELTA_LABEL: Record<ReportRange, string> = {
  today: 'vs yesterday',
  '7d': 'vs prev. 7 days',
  '30d': 'vs prev. 30 days',
  '90d': 'vs prev. 90 days',
  mtd: 'vs same days last month',
}

/** A delta tile's slot: a DeltaChip when there's a previous base, otherwise a dash. */
function deltaSlot(pct: number | null) {
  if (pct === null) return <Text tone="text-muted">—</Text>
  return <DeltaChip value={pct} format={(v) => `${Math.abs(v).toFixed(1)}%`} />
}

const SALES_COLUMNS: DataTableColumn<SalesPoint>[] = [
  { key: 'day', header: 'Day', cell: (r) => dayLabel(r.day) },
  { key: 'orders', header: 'Orders', align: 'end', cell: (r) => String(r.orders) },
  { key: 'gross', header: 'Gross sales', align: 'end', cell: (r) => formatMoney(r.gross) },
]

/** A top-sellers row enriched with its rank and share of total gross (Figma columns). */
interface RankedItem extends ItemSales {
  rank: number
  share: string
  category: string
}

const ITEM_COLUMNS: DataTableColumn<RankedItem>[] = [
  { key: 'rank', header: '#', cell: (r) => String(r.rank) },
  { key: 'name', header: 'Item', cardTitle: true, cell: (r) => r.name },
  { key: 'category', header: 'Category', cell: (r) => r.category },
  { key: 'qty', header: 'Sold', align: 'end', cell: (r) => r.qty.toLocaleString('en-NG') },
  { key: 'gross', header: 'Gross sales', align: 'end', cell: (r) => formatMoney(r.gross) },
  { key: 'share', header: 'Share of sales', align: 'end', cell: (r) => r.share },
]

/**
 * @figma-screen Owner · Reports · Summary
 * @figma-node   206:52279
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=206-52279
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/reports
 *
 * Reports summary: range picker, the six-cell KPI grid (No. of sales / Total sales value / a
 * best+lowest seller panel ‖ Items sold / Average prep time), the ranked top-sellers table
 * (# · Item · Category · Sold · Gross sales · Share of sales), and the honest sales-by-day chart.
 * Average prep time and per-item Category are now REAL (GET /owner/reports/prep-time; ItemSales
 * .categoryName, #17). The best/lowest seller panel shows a placeholder line until there are paid
 * orders rather than rendering an empty card.
 */
export function ReportsSummaryScreen() {
  const navigate = useNavigate()
  const [range, setRange] = useState<ReportRange>('7d')
  const isPhone = useBreakpoint() === 'base'

  const compareQ = useSummaryCompare(range)
  const salesQ = useSales(range)
  const itemsQ = useSalesItems(range, 5)
  const prepQ = usePrepTime(range)

  const deltas: SummaryDelta = compareQ.data?.deltas ?? { orders: null, gross: null, paidGross: null }
  const items = itemsQ.data
  const daily = salesQ.data ?? []
  const label = DELTA_LABEL[range]

  // Avg prep time, real (GET /owner/reports/prep-time): "—" until there's a completed ticket.
  const prep = prepQ.data
  const prepValue = prep && prep.readyTickets > 0 ? fmtSeconds(prep.avgPrepSeconds) : '—'
  const prepMeta =
    prep && prep.readyTickets > 0
      ? `across ${prep.readyTickets} ${prep.readyTickets === 1 ? 'order' : 'orders'}`
      : 'No completed orders yet'

  // Derived figures for the Figma stat grid + top-sellers table.
  const totalGross = (items?.items ?? []).reduce((s, it) => s + Number(it.gross.amount), 0)
  const itemsSold = (items?.items ?? []).reduce((s, it) => s + it.qty, 0)
  const rankedItems: RankedItem[] = (items?.items ?? []).map((it, i) => ({
    ...it,
    rank: i + 1,
    category: it.categoryName ?? '—',
    share: totalGross > 0 ? `${((Number(it.gross.amount) / totalGross) * 100).toFixed(1)}%` : '—',
  }))
  const sharePct = (it: ItemSales) =>
    totalGross > 0 ? `${((Number(it.gross.amount) / totalGross) * 100).toFixed(1)}%` : '—'

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Report summary"
        description="A quick read on how the restaurant is doing. Open a report above for the full detail."
        range={range}
        onRange={setRange}
        exportKind="summary"
      />

      <QueryState
        query={compareQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
            icon={<BarChart2 size={24} />}
            title="No report data yet"
            message="Once there are paid orders in this period, your summary will appear here."
          />
        }
        isEmpty={(data) => !data.current}
      >
        {(data) => {
          // `data.current` is non-null here — the empty arm (isEmpty) catches the undefined case.
          const summary = data.current!
          return (
            <Stack gap={6}>
          {/* Figma 206:52279 stat grid. The four KPI tiles and the best/lowest seller panel.
             Desktop (lg): a 3-column grid where the seller panel spans two rows (Figma). Phone
             (Figma mobile 2082:10447): everything stacks one-per-row, KPIs first then the seller
             panel last; tablet is a plain 2-column grid of the same cards. Built from one set of
             card elements so the two layouts can't drift. */}
          {renderStatGrid({
            isPhone,
            salesCard: (
              <StatCard
                label="No. of sales"
                value={summary.orders.toLocaleString('en-NG')}
                deltaSlot={deltaSlot(deltas.orders)}
                meta={label}
              />
            ),
            grossCard: (
              <StatCard
                label="Total sales value"
                value={formatMoneyWhole(summary.gross)}
                deltaSlot={deltaSlot(deltas.gross)}
                meta={label}
              />
            ),
            itemsCard: (
              <StatCard
                label="Items sold"
                value={itemsSold.toLocaleString('en-NG')}
                meta={`across ${rankedItems.length} ${rankedItems.length === 1 ? 'item' : 'items'}`}
              />
            ),
            // Avg prep time, real (GET /owner/reports/prep-time): ready_at − started_at over
            // completed tickets; honest "—" until there's data.
            prepCard: (
              <StatCard label="Average prep time" value={prepValue} meta={prepMeta} />
            ),
            sellerPanel: (
              <Box border="border" radius="card" bg="panel" style={{ paddingInline: 24, paddingBlock: 20 }}>
                {items?.top || items?.lowest ? (
                  <Stack gap={5}>
                    {items?.top ? (
                      <SellerLine
                        caption="Best selling item"
                        name={items.top.name}
                        badge={formatMoneyWhole(items.top.gross)}
                        badgeTone="positive"
                        sub={`${items.top.qty.toLocaleString('en-NG')} sold · ${sharePct(items.top)} of gross sales`}
                      />
                    ) : null}
                    {items?.lowest ? (
                      <SellerLine
                        caption="Lowest selling item"
                        name={items.lowest.name}
                        badge={formatMoneyWhole(items.lowest.gross)}
                        badgeTone="negative"
                        sub={`${items.lowest.qty.toLocaleString('en-NG')} sold · ${sharePct(items.lowest)} of gross sales`}
                      />
                    ) : null}
                  </Stack>
                ) : (
                  <Stack gap={2}>
                    <Text size="sm" tone="text-muted">
                      Best &amp; lowest sellers
                    </Text>
                    <Text size="body-sm" tone="text-muted">
                      Your best and lowest selling items will show here once there are paid orders.
                    </Text>
                  </Stack>
                )}
              </Box>
            ),
          })}

          {rankedItems.length > 0 ? (
            <Stack gap={6}>
              <SectionHeader
                isPhone={isPhone}
                title="Top selling items"
                subtitle="By gross sales in this period"
                onViewSales={() => navigate(ROUTES.OWNER.REPORTS_SALES.absPath)}
              />
              <DataTable
                label="Top selling items"
                columns={ITEM_COLUMNS}
                rows={rankedItems}
                rowKey={(r) => r.itemId}
              />
            </Stack>
          ) : (
            <Box border="border" radius="card" p={4} bg="page">
              <Text size="sm" tone="text-muted">
                No items sold in this period yet. Top sellers will appear here once there are paid
                orders.
              </Text>
            </Box>
          )}

          <SectionHeader
            isPhone={isPhone}
            title="Gross sales by day"
            subtitle={grossSoFar(daily)}
            onViewSales={() => navigate(ROUTES.OWNER.REPORTS_SALES.absPath)}
          />
          {daily.length > 0 ? (
            <Box border="border" radius="card" p={4} bg="panel">
              <Chart
                type="bar"
                yAxis
                height={248}
                data={daily.map((d) => ({ label: dayLabel(d.day), value: Number(d.gross.amount) }))}
                formatValue={ngnShort}
                highlightIndex={daily.length - 1}
                label="Gross sales by day"
              />
            </Box>
          ) : (
            <DataTable
              label="Sales by day"
              columns={SALES_COLUMNS}
              rows={daily}
              rowKey={(r) => r.day}
            />
          )}
            </Stack>
          )
        }}
      </QueryState>
    </Stack>
  )
}

/**
 * A report section header: title + subtitle on the left, a "View sales report →" link on the right.
 * Desktop/tablet keep them on one baseline-aligned row; on phone the link drops to its own row below
 * the title so neither wraps awkwardly (the Figma mobile frame has no inline link here).
 */
function SectionHeader({
  isPhone,
  title,
  subtitle,
  onViewSales,
}: {
  isPhone: boolean
  title: string
  subtitle: string
  onViewSales: () => void
}) {
  const heading = (
    <Stack gap={1}>
      <Text as="h2" size="xl" weight="medium">
        {title}
      </Text>
      <Text size="sm" tone="text-muted">
        {subtitle}
      </Text>
    </Stack>
  )
  const link = (
    <Button variant="ghost" onClick={onViewSales}>
      View sales report →
    </Button>
  )
  if (isPhone) {
    return (
      <Stack gap={2}>
        {heading}
        <Row>{link}</Row>
      </Stack>
    )
  }
  return (
    <Row gap={4} align="end">
      {heading}
      <Spacer grow />
      {link}
    </Row>
  )
}

/**
 * The reports stat grid, in two layouts from one set of cards so they can't drift.
 * - Desktop/tablet: a Grid. At lg it is 3-up and the seller panel spans two rows (Figma 206:52279),
 *   with the exact child order sales → gross → seller → items → prep that produces that layout; at
 *   md it is a plain 2-up grid (the row-span is harmless there).
 * - Phone: a single-column Stack with the four KPIs first and the seller panel last, matching the
 *   Figma mobile frame 2082:10447. No Tailwind — layout comes from primitives + inline grid-row.
 */
function renderStatGrid({
  isPhone,
  salesCard,
  grossCard,
  itemsCard,
  prepCard,
  sellerPanel,
}: {
  isPhone: boolean
  salesCard: ReactNode
  grossCard: ReactNode
  itemsCard: ReactNode
  prepCard: ReactNode
  sellerPanel: ReactNode
}) {
  if (isPhone) {
    return (
      <Stack gap={3}>
        {salesCard}
        {grossCard}
        {itemsCard}
        {prepCard}
        {sellerPanel}
      </Stack>
    )
  }
  return (
    <Grid cols={{ base: 1, md: 2, lg: 3 }} gap={3}>
      {salesCard}
      {grossCard}
      <Box style={{ gridRow: 'span 2' }}>{sellerPanel}</Box>
      {itemsCard}
      {prepCard}
    </Grid>
  )
}

/** One "Best / Lowest selling item" block inside the reports stat panel (Figma 206:52279). */
function SellerLine({
  caption,
  name,
  badge,
  badgeTone,
  sub,
}: {
  caption: string
  name: string
  badge: string
  badgeTone: 'positive' | 'negative'
  sub: string
}) {
  return (
    <Stack gap={2}>
      <Text size="sm" tone="text-muted">
        {caption}
      </Text>
      <Row gap={2} align="center">
        <Text size="lg" weight="medium" truncate>
          {name}
        </Text>
        <Badge variant={badgeTone}>{badge}</Badge>
      </Row>
      <Text size="body-sm" tone="text-muted">
        {sub}
      </Text>
    </Stack>
  )
}

function dayLabel(day: string): string {
  return new Date(day).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}

/** Minor units (kobo) → a compact ₦ axis label: ₦120k, ₦1.2m. */
function ngnShort(minor: number): string {
  const naira = minor / 100
  if (naira >= 1_000_000) return `₦${trimZero(naira / 1_000_000)}m`
  if (naira >= 1_000) return `₦${trimZero(naira / 1_000)}k`
  return `₦${Math.round(naira)}`
}

function trimZero(n: number): string {
  return n.toFixed(1).replace(/\.0$/, '')
}

/** "₦X so far this period" caption from the summed daily gross. */
function grossSoFar(daily: SalesPoint[]): string {
  const total = daily.reduce((sum, d) => sum + Number(d.gross.amount), 0)
  return `${ngnShort(total)} across ${daily.length} ${daily.length === 1 ? 'day' : 'days'}`
}
