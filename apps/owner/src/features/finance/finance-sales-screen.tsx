import { useMemo, useState } from 'react'
import { formatMoney } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  DataTable,
  DateRangePicker,
  EmptyState,
  FilterButton,
  FilterChecklist,
  FilterPanel,
  Grid,
  Input,
  MetricCard,
  QueryState,
  Row,
  SegmentedControl,
  Spacer,
  Stack,
  Text,
  useBreakpoint,
} from '@servd/ui'
import type { BadgeProps, DataTableColumn, DateRangeOption } from '@servd/ui'
import { Download, Search, Wallet } from '@icons'
import { useTables } from '../tables/api/use-tables'
import { useAllMenuItems } from './api/use-sales-filter-options'
import {
  DATE_OPTIONS,
  NO_FILTERS,
  STATE_OPTIONS,
  activeFilterCount,
  type SalesFilters,
} from './helpers/sales-filters'
import { useFinanceExport } from './api/use-finance-export'
import { FinanceTabs } from './widgets/finance-tabs'
import { PaymentMixCard } from './widgets/payment-mix-card'
import { SaleDrawer } from './widgets/sale-drawer'
import {
  useFinanceCompare,
  useFinanceSummary,
  usePaymentMix,
  useSalesArchive,
} from './api/use-finance'
import type { ArchiveOrderView, PaymentState, SummaryDelta } from './types/finance'

type SalesTab = 'all' | 'paid' | 'refunded'

const RANGES: DateRangeOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'mtd', label: 'This month' },
]

/** A signed percent → the metric card's delta magnitude + direction. */
function deltaProps(pct: SummaryDelta['gross'] | undefined): { delta?: string; deltaDirection: 'up' | 'down' } {
  if (pct === null || pct === undefined) return { deltaDirection: 'up' }
  return { delta: `${Math.abs(pct).toFixed(1)}%`, deltaDirection: pct < 0 ? 'down' : 'up' }
}

const SALE_BADGE: Record<PaymentState, { variant: BadgeProps['variant']; label: string }> = {
  paid: { variant: 'positive', label: 'Paid' },
  refunded: { variant: 'negative', label: 'Refunded' },
  partial: { variant: 'warning', label: 'Part-refunded' },
  unpaid: { variant: 'default', label: 'Unpaid' },
}

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })

/**
 * @figma-screen Owner · Finance · Sales
 * @figma-node   205:50736
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=205-50736
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/payouts
 *
 * Finance → Sales: the cross-branch, cursor-paginated sales archive (FLAG-17) with headline stats
 * and the payment-mix card, filterable by state + searchable. A row opens the sale drawer (its full
 * detail is a separate fetch) with a refund action.
 */
export function FinanceSalesScreen() {
  const [tab, setTab] = useState<SalesTab>('all')
  const [query, setQuery] = useState('')
  const [saleId, setSaleId] = useState<string | null>(null)
  const [range, setRange] = useState('7d')
  // Phone: header splits to two rows; the 4 metric cards go 2×2 (the long ₦ values clip at 4-up below a
  // desktop width — Figma mobile 2061:8514 uses 2-up); the filter row stacks.
  const isPhone = useBreakpoint() === 'base'

  const { start: startExport, busy: exportBusy } = useFinanceExport(range)
  const [filters, setFilters] = useState<SalesFilters>(NO_FILTERS)
  const [draft, setDraft] = useState<SalesFilters>(NO_FILTERS)
  const [filterOpen, setFilterOpen] = useState(false)
  const filterCount = activeFilterCount(filters)
  const archiveQ = useSalesArchive(filters)
  const menuItemsQ = useAllMenuItems(filterOpen)
  const summaryQ = useFinanceSummary()
  const compareQ = useFinanceCompare()
  const methodsQ = usePaymentMix()
  const tablesQ = useTables()

  const orders = useMemo(
    () => (archiveQ.data?.pages ?? []).flatMap((p) => p.orders),
    [archiveQ.data],
  )
  const tableLabels = useMemo(
    () => new Map((tablesQ.data ?? []).map((t) => [t.id, t.label])),
    [tablesQ.data],
  )
  const deltas = compareQ.data?.deltas

  const counts = useMemo(() => {
    return {
      all: orders.length,
      paid: orders.filter((o) => o.paymentState === 'paid').length,
      refunded: orders.filter((o) => o.paymentState === 'refunded' || o.paymentState === 'partial').length,
    }
  }, [orders])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return orders.filter((o) => {
      if (tab === 'paid' && o.paymentState !== 'paid') return false
      if (tab === 'refunded' && o.paymentState !== 'refunded' && o.paymentState !== 'partial') return false
      if (!q) return true
      const label = o.tableId ? (tableLabels.get(o.tableId) ?? '') : ''
      return o.ref.toLowerCase().includes(q) || label.toLowerCase().includes(q)
    })
  }, [orders, tab, query, tableLabels])

  const tableLabel = (id: string | null) => (id ? (tableLabels.get(id) ?? '—') : '—')

  const columns: DataTableColumn<ArchiveOrderView>[] = [
    { key: 'date', header: 'Date', cell: (s) => dateLabel(s.placedAt) },
    { key: 'order', header: 'Order', cell: (s) => <Text tone="text-link">#{s.ref}</Text>, cardTitle: true },
    { key: 'table', header: 'Table', cell: (s) => tableLabel(s.tableId) },
    { key: 'total', header: 'Total', align: 'end', cell: (s) => formatMoney(s.total) },
    {
      key: 'status',
      header: 'Status',
      cell: (s) => <Badge variant={SALE_BADGE[s.paymentState].variant}>{SALE_BADGE[s.paymentState].label}</Badge>,
    },
  ]

  return (
    <Box
      style={{
        width: '100%',
      }}
    >
      <Stack gap={5}>
        <FinanceTabs />

        {/* Page header: title · date range · export. On phone the controls drop to a second row. */}
        {isPhone ? (
          <Stack gap={4}>
            <Text as="h1" size="display" weight="medium">
              Finance
            </Text>
            <Row gap={3} align="center">
              <DateRangePicker value={range} onChange={setRange} options={RANGES} />
              <Spacer grow />
              <Button variant="primary" leftIcon={<Download size={16} />} loading={exportBusy} disabled={exportBusy} onClick={startExport}>
                Export report
              </Button>
            </Row>
          </Stack>
        ) : (
          <Row gap={3} align="center">
            <Text as="h1" size="display" weight="medium">
              Finance
            </Text>
            <Spacer grow />
            <DateRangePicker value={range} onChange={setRange} options={RANGES} />
            <Button variant="primary" leftIcon={<Download size={16} />} loading={exportBusy} disabled={exportBusy} onClick={startExport}>
              Export report
            </Button>
          </Row>
        )}

        <Text size="body-lg" tone="text-muted">
          Money in, taxes and payouts across all branches. Amounts include orders paid at the table and
          at the counter.
        </Text>

        <QueryState
          query={summaryQ}
          skeleton={
            <Grid cols={{ base: 2, md: 2, lg: 4 }} gap={3}>
              <MetricCard loading label="" value="" />
              <MetricCard loading label="" value="" />
              <MetricCard loading label="" value="" />
              <MetricCard loading label="" value="" />
            </Grid>
          }
          empty={
            <EmptyState
              icon={<Wallet size={24} />}
              title="No sales yet"
              message="Once guests pay, your sales summary and history will appear here."
            />
          }
          isEmpty={(data) => !data}
        >
          {(summary) => (
            <>
              <Grid cols={{ base: 2, md: 2, lg: 4 }} gap={3}>
              <MetricCard
                label="Total sales"
                value={formatMoney(summary.paidGross)}
                help="What guests paid, including VAT and service"
                {...deltaProps(deltas?.paidGross)}
                deltaLabel="vs prev. week"
                meta="What guests paid, incl. VAT and service"
              />
              <MetricCard
                label="Gross sales"
                value={formatMoney(summary.gross)}
                help="Menu prices before discounts and refunds"
                {...deltaProps(deltas?.gross)}
                deltaLabel="vs prev. week"
                meta="Menu prices, before discounts and refunds"
              />
              <MetricCard
                label="No. of sales"
                value={String(summary.paidOrders)}
                help="Count of paid orders"
                {...deltaProps(deltas?.orders)}
                deltaLabel="vs prev. week"
                meta="Paid orders"
              />
              <MetricCard
                label="Taxes collected"
                value={formatMoney(summary.tax)}
                help="VAT collected on net sales"
                deltaLabel="vs prev. week"
                meta="VAT at 7.5% on net sales"
              />
            </Grid>

            <PaymentMixCard methods={methodsQ.data ?? []} />

            {/* Sales history. */}
            <Box pt={2}>
              <Stack gap={1}>
                <Text as="h2" size="heading" weight="medium">
                  Sales history
                </Text>
                <Text size="body-sm" tone="text-muted">
                  Every paid order, newest first. Select a sale to see its receipt.
                </Text>
              </Stack>
            </Box>

            {(() => {
              const segmented = (
                <SegmentedControl
                  label="Filter sales"
                  size="sm"
                  options={[
                    { value: 'all', label: `All  ${counts.all}` },
                    { value: 'paid', label: `Paid  ${counts.paid}` },
                    { value: 'refunded', label: `Refunded  ${counts.refunded}` },
                  ]}
                  value={tab}
                  onChange={setTab}
                />
              )
              const searchField = (
                <Box style={{ flex: 1, minWidth: 0 }}>
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by order number or table"
                    aria-label="Search by order number or table"
                    leftElement={<Search size={16} />}
                  />
                </Box>
              )
              const filterTrigger = (
                <Box style={{ position: 'relative' }}>
                  <FilterButton
                    state={filterOpen ? 'open' : filterCount > 0 ? 'applied' : 'default'}
                    count={filterCount}
                    onClick={() => {
                      setDraft(filters)
                      setFilterOpen((o) => !o)
                    }}
                  />
                  <FilterPanel
                    open={filterOpen}
                    onClose={() => setFilterOpen(false)}
                    onClear={() => setDraft(NO_FILTERS)}
                    onApply={() => {
                      setFilters(draft)
                      setFilterOpen(false)
                    }}
                    sections={[
                      {
                        id: 'date',
                        label: 'Date',
                        count: draft.date ? 1 : 0,
                        pane: (
                          <FilterChecklist
                            options={DATE_OPTIONS}
                            value={new Set(draft.date ? [draft.date] : [])}
                            onChange={(next) => setDraft((d) => ({ ...d, date: [...next].filter((v) => v !== d.date)[0] ?? null }))}
                          />
                        ),
                      },
                      {
                        id: 'status',
                        label: 'Status',
                        count: draft.states.length,
                        pane: (
                          <FilterChecklist
                            options={STATE_OPTIONS}
                            value={new Set(draft.states)}
                            onChange={(next) => setDraft((d) => ({ ...d, states: [...next] }))}
                          />
                        ),
                      },
                      {
                        id: 'amount',
                        label: 'Amount',
                        count: draft.amountMin !== '' || draft.amountMax !== '' ? 1 : 0,
                        pane: (
                          <Stack gap={4} style={{ paddingTop: 8 }}>
                            <Text size="body-sm" tone="text-muted">
                              Show sales with a total between these amounts (₦).
                            </Text>
                            <Row gap={3}>
                              <Input
                                aria-label="Minimum amount"
                                inputMode="numeric"
                                placeholder="Min"
                                value={draft.amountMin}
                                onChange={(e) => setDraft((d) => ({ ...d, amountMin: e.target.value.replace(/[^\d]/g, '') }))}
                              />
                              <Input
                                aria-label="Maximum amount"
                                inputMode="numeric"
                                placeholder="Max"
                                value={draft.amountMax}
                                onChange={(e) => setDraft((d) => ({ ...d, amountMax: e.target.value.replace(/[^\d]/g, '') }))}
                              />
                            </Row>
                          </Stack>
                        ),
                      },
                      {
                        id: 'tables',
                        label: 'Tables',
                        count: draft.tables.length,
                        pane: (
                          <FilterChecklist
                            options={(tablesQ.data ?? []).map((t) => ({ value: t.id, label: t.label }))}
                            value={new Set(draft.tables)}
                            onChange={(next) => setDraft((d) => ({ ...d, tables: [...next] }))}
                            empty="No tables yet."
                          />
                        ),
                      },
                      {
                        id: 'items',
                        label: 'Menu items',
                        count: draft.items.length,
                        pane: (
                          <FilterChecklist
                            options={menuItemsQ.items.map((i) => ({ value: i.id, label: i.name }))}
                            value={new Set(draft.items)}
                            onChange={(next) => setDraft((d) => ({ ...d, items: [...next] }))}
                            empty={menuItemsQ.isLoading ? 'Loading menu items…' : 'No menu items yet.'}
                          />
                        ),
                      },
                    ]}
                  />
                </Box>
              )
              return isPhone ? (
                // Phone: the segment control on its own row, then search + filters below (Figma mobile 2061:8514).
                <Stack gap={3}>
                  {segmented}
                  <Row gap={3}>
                    {searchField}
                    {filterTrigger}
                  </Row>
                </Stack>
              ) : (
                <Row gap={4} align="center">
                  {segmented}
                  {searchField}
                  {filterTrigger}
                </Row>
              )
            })()}

            <DataTable
              label="Sales history"
              columns={columns}
              rows={rows}
              rowKey={(s) => s.id}
              onRowClick={(s) => setSaleId(s.id)}
              emptyState={
                filterCount > 0 ? (
                  <EmptyState
                    title="No sales match these filters"
                    message="Try widening the date, amount or status, or clear the filters to see every sale."
                    action={
                      <Button variant="secondary" onClick={() => setFilters(NO_FILTERS)}>
                        Clear filters
                      </Button>
                    }
                  />
                ) : (
                  <Box py={8}>
                    <Text tone="text-muted" align="center">
                      No sales match. Try an order number like SV-2476 or a table name.
                    </Text>
                  </Box>
                )
              }
            />

            <Row gap={4} align="center">
              <Text size="body-sm" tone="text-muted">
                Showing {rows.length} of {counts.all} sales
              </Text>
              <Spacer grow />
              {archiveQ.hasNextPage ? (
                <Button
                  variant="secondary"
                  onClick={() => archiveQ.fetchNextPage()}
                  loading={archiveQ.isFetchingNextPage}
                >
                  Load more
                </Button>
              ) : null}
            </Row>
            </>
          )}
        </QueryState>

        <SaleDrawer saleId={saleId} tableLabels={tableLabels} onClose={() => setSaleId(null)} />
      </Stack>
    </Box>
  )
}
