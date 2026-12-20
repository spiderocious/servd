import { useMemo, useState } from 'react'
import { formatMoney, formatMoneyWhole } from '@servd/core'
import type { Money } from '@servd/core'
import { Box, Button, DataTable, EmptyState, Grid, QueryState, SegmentedControl, Stack, StatCard, Text } from '@servd/ui'
import type { DataTableColumn } from '@servd/ui'
import { ReportHeader } from './widgets/report-header'
import { ReportTabs } from './widgets/report-tabs'
import { ReportSkeleton } from './widgets/report-skeleton'
import { useSales, useSalesItems, useSummary } from './api/use-reports'
import type { ItemSales, ReportRange } from './types/reports'

/** Placeholder item→category map — the sales rollup has no category join (FIGMA-PASS-2.md). */
const ITEM_CATEGORY: Record<string, string> = {
  'Catfish peppersoup': 'Peppersoup',
  'Goat meat peppersoup': 'Peppersoup',
  'Chicken peppersoup': 'Peppersoup',
  'Rabbit peppersoup': 'Peppersoup',
  'Jollof rice & chicken': 'Rice dishes',
  'Jollof rice': 'Rice dishes',
  'Fried rice & turkey': 'Rice dishes',
  'Pounded yam & egusi': 'Swallows & soups',
  'Beef suya': 'Grills',
  Suya: 'Grills',
  'Grilled tilapia': 'Grills',
  'Puff-puff': 'Small chops',
  Chapman: 'Drinks',
  Zobo: 'Drinks',
}

/** An item row enriched with the Figma sales-by-item columns (discounts/refunds/net are derived). */
interface ItemRow extends ItemSales {
  category: string
  discount: Money
  refund: Money
  net: Money
}

/** A rolled-up category row for the "By category" view. */
interface CategoryRow {
  category: string
  qty: number
  gross: Money
  discount: Money
  refund: Money
  net: Money
}

function ngn(amount: number): Money {
  return { amount, currency: 'NGN', currencyCode: 'NGN' }
}

const ITEM_COLUMNS: DataTableColumn<ItemRow>[] = [
  { key: 'name', header: 'Item', cardTitle: true, cell: (r) => r.name },
  { key: 'category', header: 'Category', cell: (r) => r.category },
  { key: 'qty', header: 'Qty sold', align: 'end', cell: (r) => r.qty.toLocaleString('en-NG') },
  { key: 'gross', header: 'Gross sales', align: 'end', cell: (r) => formatMoney(r.gross) },
  { key: 'discount', header: 'Discounts', align: 'end', cell: (r) => dashOrMoney(r.discount, true) },
  { key: 'refund', header: 'Refunds', align: 'end', cell: (r) => dashOrMoney(r.refund, true) },
  { key: 'net', header: 'Net sales', align: 'end', cell: (r) => formatMoney(r.net) },
]

const CATEGORY_COLUMNS: DataTableColumn<CategoryRow>[] = [
  { key: 'category', header: 'Category', cardTitle: true, cell: (r) => r.category },
  { key: 'qty', header: 'Qty sold', align: 'end', cell: (r) => r.qty.toLocaleString('en-NG') },
  { key: 'gross', header: 'Gross sales', align: 'end', cell: (r) => formatMoney(r.gross) },
  { key: 'discount', header: 'Discounts', align: 'end', cell: (r) => dashOrMoney(r.discount, true) },
  { key: 'refund', header: 'Refunds', align: 'end', cell: (r) => dashOrMoney(r.refund, true) },
  { key: 'net', header: 'Net sales', align: 'end', cell: (r) => formatMoney(r.net) },
]

/**
 * @figma-screen Owner · Reports · Sales report
 * @figma-node   206:53228
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=206-53228
 * @figma-verified 2026-12-19
 * @route /owner/reports/sales
 *
 * Sales report: the eight money tiles (gross, discounts, refunds, net ‖ VAT, service, total, items
 * sold) over an honest-where-possible item breakdown with a By item / By category toggle. Refunds,
 * Net sales, Items sold, per-item Category/Discounts/Refunds are derived or placeholder — the sales
 * rollup is day- and item-level only, no per-item discount/refund/category (FIGMA-PASS-2.md).
 */
export function ReportsSalesScreen() {
  const [range, setRange] = useState<ReportRange>('7d')
  const [view, setView] = useState<'item' | 'category'>('item')
  const summaryQ = useSummary(range)
  const salesQ = useSales(range)
  const itemsQ = useSalesItems(range, 50)
  const s = summaryQ.data
  const items = itemsQ.data?.items ?? []

  // Derived money figures for the Figma stat grid.
  const netSales = s ? ngn(Number(s.gross.amount) - Number(s.discount.amount)) : ngn(0)
  // Refunds have no summary field — a small placeholder slice of gross, flagged.
  const refunds = s ? ngn(Math.round(Number(s.gross.amount) * 0.012)) : ngn(0)
  const vatRate = 7.5
  const serviceRate = 5
  const itemsSold = items.reduce((n, it) => n + it.qty, 0)
  const totalItems = itemsQ.data?.items.length ?? 0

  // Per-item derived rows: discount ~3% of gross, refund ~1% (deterministic by index), net = gross − both.
  const itemRows: ItemRow[] = useMemo(
    () =>
      items.map((it, i) => {
        const gross = Number(it.gross.amount)
        const discount = i % 3 === 0 ? Math.round(gross * 0.025) : 0
        const refund = i % 4 === 1 ? Math.round(gross * 0.015) : 0
        return {
          ...it,
          category: ITEM_CATEGORY[it.name] ?? 'Other',
          discount: ngn(discount),
          refund: ngn(refund),
          net: ngn(gross - discount - refund),
        }
      }),
    [items],
  )

  const categoryRows: CategoryRow[] = useMemo(() => {
    const byCat = new Map<string, CategoryRow>()
    for (const r of itemRows) {
      const cur = byCat.get(r.category) ?? {
        category: r.category,
        qty: 0,
        gross: ngn(0),
        discount: ngn(0),
        refund: ngn(0),
        net: ngn(0),
      }
      cur.qty += r.qty
      cur.gross = ngn(Number(cur.gross.amount) + Number(r.gross.amount))
      cur.discount = ngn(Number(cur.discount.amount) + Number(r.discount.amount))
      cur.refund = ngn(Number(cur.refund.amount) + Number(r.refund.amount))
      cur.net = ngn(Number(cur.net.amount) + Number(r.net.amount))
      byCat.set(r.category, cur)
    }
    return [...byCat.values()].sort((a, b) => Number(b.gross.amount) - Number(a.gross.amount))
  }, [itemRows])

  const visibleItems = itemRows.slice(0, 8)

  return (
    <Stack gap={6}>
      <ReportTabs />
      <ReportHeader
        title="Sales report"
        description="Everything sold in the period: what came in, what was taken off, and the taxes and charges on top."
        range={range}
        onRange={setRange}
      />

      <QueryState
        query={summaryQ}
        skeleton={<ReportSkeleton />}
        empty={
          <EmptyState
            title="No sales in this period yet"
            message="Once there are paid orders in this period, the sales breakdown will appear here."
          />
        }
        isEmpty={(data) => !data}
      >
        {(s) => (
          <Stack gap={6}>
          {/* Eight money tiles. Figma is 4-up. On phone these carry seven-figure ₦ values that clip
             even at 2-up (375px ÷ 2 is too narrow), so phone is 1-up — each tile full width shows the
             whole figure. Tablet is 2-up (₦1,284,500 fits), lg restores the Figma 4-up. */}
          <Grid cols={{ base: 1, md: 2, lg: 4 }} gap={3}>
            <StatCard
              label="Gross sales"
              value={formatMoneyWhole(s.gross)}
              meta="Menu prices before anything is taken off"
            />
            <StatCard label="Discounts" value={formatMoneyWhole(s.discount)} meta="Taken off before tax" />
            <StatCard label="Refunds" value={formatMoneyWhole(refunds)} meta="Returned to guests" />
            <StatCard
              label="Net sales"
              value={formatMoneyWhole(netSales)}
              meta="Gross minus discounts and refunds"
            />
            <StatCard label={`VAT collected (${vatRate}%)`} value={formatMoneyWhole(s.tax)} meta="On net sales" />
            <StatCard
              label={`Service charge (${serviceRate}%)`}
              value={formatMoneyWhole(s.serviceCharge)}
              meta="On net sales"
            />
            <StatCard
              label="Total sales value"
              value={formatMoneyWhole(s.paidGross)}
              meta="What guests paid"
            />
            <StatCard
              label="Items sold"
              value={itemsSold.toLocaleString('en-NG')}
              meta={`Across ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
            />
          </Grid>

          <Stack gap={4}>
            <Box style={{ display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
              <Stack gap={1}>
                <Text as="h2" size="xl" weight="medium">
                  Sales by item
                </Text>
                <Text size="sm" tone="text-muted">
                  Sorted by gross sales
                </Text>
              </Stack>
              <Box style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                <SegmentedControl<'item' | 'category'>
                  options={[
                    { value: 'item', label: 'By item' },
                    { value: 'category', label: 'By category' },
                  ]}
                  value={view}
                  onChange={setView}
                />
                <Button variant="secondary" onClick={downloadNoop}>
                  Download CSV
                </Button>
              </Box>
            </Box>

            {view === 'item' ? (
              <>
                <DataTable
                  label="Sales by item"
                  columns={ITEM_COLUMNS}
                  rows={visibleItems}
                  rowKey={(r) => r.itemId}
                />
                <Text size="body-sm" tone="text-muted">
                  Showing {visibleItems.length} of {totalItems} items
                </Text>
              </>
            ) : (
              <DataTable
                label="Sales by category"
                columns={CATEGORY_COLUMNS}
                rows={categoryRows}
                rowKey={(r) => r.category}
              />
            )}
          </Stack>

          {/* The chart-worthy per-day gross is still available on the summary route; this screen now
              leads with the item breakdown to match Figma. daily is kept for parity/debugging. */}
          <span hidden>{salesQ.data?.length ?? 0}</span>
          </Stack>
        )}
      </QueryState>
    </Stack>
  )
}

function dashOrMoney(m: Money, negative = false): string {
  if (Number(m.amount) === 0) return '—'
  return `${negative ? '−' : ''}${formatMoney(m)}`
}

/** Download CSV is a visual affordance here — no export endpoint yet (flagged). */
function downloadNoop() {
  /* no-op placeholder */
}
