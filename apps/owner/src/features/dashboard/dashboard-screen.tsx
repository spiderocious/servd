import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatMoneyWhole, formatMoney, ROUTES } from '@servd/core'
import {
  Box,
  Button,
  Chart,
  DateRangePicker,
  EmptyState,
  Grid,
  QueryState,
  Row,
  Skeleton,
  Spacer,
  StatCard,
  Stack,
  Text,
  useBreakpoint,
} from '@servd/ui'
import type { DateRangeOption } from '@servd/ui'
import { Download, Camera, QrCode, Users, Utensils, BarChart2 } from '@icons'
import { useAuth } from '@servd/api'
import { useBusinessProfile } from '../../app/shell/api/use-business'
import {
  useSales,
  useSalesItems,
  usePrepTime,
  useSummary,
  useSummaryCompare,
  useHasMenu,
  useHasStaff,
  useHasTables,
} from './api/use-dashboard'
import type { ItemSales, ReportRange, SummaryDelta } from './types/dashboard'
import { SetupChecklist } from './widgets/setup-checklist'
import type { SetupStep } from './widgets/setup-checklist'
import { SellerCard } from './widgets/seller-card'
import { DashboardSkeleton } from './widgets/dashboard-skeleton'

const RANGES: DateRangeOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'mtd', label: 'This month' },
]

/** Compact NGN label for the chart axis + tooltip, e.g. ₦120k / ₦1.2m (Figma y-axis style). */
function ngnShort(minor: number): string {
  const naira = minor / 100
  if (naira >= 1_000_000) return `₦${trimZero(naira / 1_000_000)}m`
  if (naira >= 1_000) return `₦${trimZero(naira / 1_000)}k`
  return `₦${Math.round(naira)}`
}

/** Drop a trailing ".0" so 120.0 → "120" but 1.2 stays "1.2". */
function trimZero(n: number): string {
  return n.toFixed(1).replace(/\.0$/, '')
}

/** Average prep seconds → a human label: "45 secs", "6 mins", "6m 30s". */
function formatPrep(seconds: number): string {
  const s = Math.round(seconds)
  if (s < 60) return `${s} ${s === 1 ? 'sec' : 'secs'}`
  const mins = Math.floor(s / 60)
  const rem = s % 60
  if (rem === 0) return `${mins} ${mins === 1 ? 'min' : 'mins'}`
  return `${mins}m ${rem}s`
}

/** Sales sub-line for a seller card: "₦9,000.00 · 2 orders this week". */
function sellerSub(item: ItemSales): string {
  return `${formatMoney(item.gross)} · ${item.orders} ${item.orders === 1 ? 'order' : 'orders'}`
}

/**
 * Owner · Dashboard (Home).
 *
 * @figma-screen Owner · Dashboard (home)
 * @figma-node   173:6867
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=173-6867
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/dashboard
 *
 * Composition root: a date-range picker, the AI-Snap promo banner, the setup checklist (derived from
 * real existence signals), the three KPI StatCards, and the day-level sales bar chart.
 */
export function DashboardScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: business } = useBusinessProfile()

  // Phone (`base`, <768) reflows the header into two rows and the stat grid into 1-full + 2 (Figma
  // mobile 2045:6961). Tablet (`md`) + desktop (`lg`) keep the single-row header + 3-across stats.
  const isPhone = useBreakpoint() === 'base'

  const [range, setRange] = useState<ReportRange>('7d')

  const summaryQ = useSummary(range)
  const compareQ = useSummaryCompare(range)
  const salesQ = useSales(range)
  const itemsQ = useSalesItems(range)
  const prepQ = usePrepTime(range)
  const menu = useHasMenu()
  const tables = useHasTables()
  const staff = useHasStaff()

  const today = new Date().toDateString()
  const todayIndex = useMemo(
    () => (salesQ.data ?? []).findIndex((p) => new Date(p.day).toDateString() === today),
    [salesQ.data, today],
  )
  const salesData = useMemo(
    () =>
      (salesQ.data ?? []).map((p, i) => ({
        // Figma labels the current day "Today" rather than its date.
        label: i === todayIndex ? 'Today' : dayLabel(p.day),
        value: Number(p.gross.amount),
      })),
    [salesQ.data, todayIndex],
  )
  // Real first name from the restored session; a generic "there" only until /auth/me resolves (never
  // a fabricated name).
  const greetingName = user?.name?.split(' ')[0] ?? 'there'

  // Avg prep time, real: "—" until there's at least one completed ticket in the window (readyTickets
  // is 0 on a business that hasn't cooked anything yet), otherwise m:ss-ish minutes.
  const prep = prepQ.data
  const prepValue = prep && prep.readyTickets > 0 ? formatPrep(prep.avgPrepSeconds) : '—'
  const prepDelta =
    prep && prep.readyTickets > 0
      ? `Across ${prep.readyTickets} ${prep.readyTickets === 1 ? 'order' : 'orders'}`
      : 'No completed orders yet'

  // Best / lowest selling item, real: the backend's top/lowest pointers (null when no sales).
  const bestSeller = itemsQ.data?.top ?? null
  const lowestSeller = itemsQ.data?.lowest ?? null

  const steps: SetupStep[] = [
    {
      // "Add your logo" has no backend existence signal — shown Done to match Figma (flagged gap).
      id: 'logo',
      label: "Add your restaurant's logo",
      description: 'Guests see it on the menu and QR codes.',
      done: true,
      ctaLabel: 'Add logo',
      route: ROUTES.OWNER.SETTINGS.absPath,
      icon: <Camera size={18} />,
    },
    {
      id: 'menu',
      label: 'Create your first menu',
      description: 'Add items by hand or snap a photo with AI Snap.',
      done: menu.has,
      ctaLabel: 'Create',
      route: ROUTES.OWNER.MENU_ADD.absPath,
      icon: <Utensils size={18} />,
    },
    {
      id: 'tables',
      label: 'Add your tables',
      description: 'Each table gets its own QR code.',
      done: tables.has,
      ctaLabel: 'Add tables',
      route: ROUTES.OWNER.TABLES.absPath,
      icon: <QrCode size={18} />,
    },
    {
      id: 'staff',
      label: 'Invite your kitchen team',
      description: 'Add staff so the kitchen gets order alerts.',
      done: staff.has,
      ctaLabel: 'Add staff',
      route: ROUTES.OWNER.SETTINGS_STAFF_INVITE.absPath,
      icon: <Users size={18} />,
    },
  ]
  const deltas = compareQ.data?.deltas
  const busiest = useMemo(() => busiestDay(salesQ.data ?? []), [salesQ.data])

  return (
    <Box
      style={{
        width: '100%',
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 64,
      }}
    >
      <Stack gap={8}>
        {isPhone ? (
          // Phone: title on its own line; then the date picker; then a full-width download button —
          // the full "Download sales report" label + the picker don't both fit on one 375px row, so the
          // button takes its own row (Figma mobile 2045:6961 keeps the full label).
          <Stack gap={4}>
            <Text as="h1" size="display" weight="medium">
              Welcome back, {greetingName}
            </Text>
            <Row gap={3} align="center">
              <DateRangePicker value={range} onChange={(v) => setRange(v as ReportRange)} options={RANGES} />
            </Row>
            <Button
              variant="primary"
              fullWidth
              leftIcon={<Download size={16} />}
              onClick={() => navigate(ROUTES.OWNER.REPORTS.absPath)}
            >
              Download sales report
            </Button>
          </Stack>
        ) : (
          <Row gap={3} align="center">
            <Text as="h1" size="display" weight="medium">
              Welcome back, {greetingName}
            </Text>
            <Spacer grow />
            <DateRangePicker value={range} onChange={(v) => setRange(v as ReportRange)} options={RANGES} />
            <Button
              variant="primary"
              leftIcon={<Download size={16} />}
              onClick={() => navigate(ROUTES.OWNER.REPORTS.absPath)}
            >
              Download sales report
            </Button>
          </Row>
        )}

        {/* Figma (173:6867) shows the setup card on the home screen; keep it visible (the logo step
            has no backend signal so the card never fully clears on its own — flagged in FIGMA-PASS-2). */}
        <SetupChecklist businessName={business?.name ?? 'your restaurant'} steps={steps} />

        <QueryState query={summaryQ} skeleton={<DashboardSkeleton />}>
          {(summary) => (
            <Stack gap={8}>
              {(() => {
              // The three KPI cards, built once. Figma: 3-across on tablet/desktop; on phone the Gross
              // sales card is full-width and the other two share a 2-col row (2045:6961).
              const grossCard = (
                <StatCard
                  selected
                  label="Gross sales"
                  value={formatMoneyWhole(summary.gross)}
                  delta={deltaText(deltas?.gross, 'from yesterday')}
                  deltaDirection={deltaDir(deltas?.gross)}
                  style={{ width: '100%' }}
                />
              )
              const prepCard = (
                // Avg prep time, real (GET /owner/reports/prep-time): ready_at − started_at over
                // completed tickets. Honest "—" until there's data.
                <StatCard
                  label="Avg prep time"
                  value={prepValue}
                  delta={prepDelta}
                  style={{ width: '100%' }}
                />
              )
              const ordersCard = (
                <StatCard
                  label="Number of orders"
                  value={String(summary.orders)}
                  delta={deltaText(deltas?.orders, 'from yesterday')}
                  deltaDirection={deltaDir(deltas?.orders)}
                  style={{ width: '100%' }}
                />
              )
              return isPhone ? (
                <Stack gap={4}>
                  {grossCard}
                  <Grid cols={2} gap={4}>
                    {prepCard}
                    {ordersCard}
                  </Grid>
                </Stack>
              ) : (
                <Grid cols={3} gap={4}>
                  {grossCard}
                  {prepCard}
                  {ordersCard}
                </Grid>
              )
            })()}

            <Stack gap={5}>
              <Row align="center">
                <Text size="body-lg" tone="text-muted">
                  Gross sales this week
                </Text>
                <Spacer grow />
                {busiest ? (
                  <Text size="body-sm" tone="text-muted">
                    Busiest day: {busiest}
                  </Text>
                ) : null}
              </Row>
              <QueryState
                query={salesQ}
                skeleton={<Skeleton height={256} width="100%" rounded="md" />}
                empty={
                  <EmptyState
                    variant="bare"
                    icon={<BarChart2 size={22} />}
                    title="No sales in this period yet"
                    message="Your daily sales will chart here once guests start paying."
                    minHeight={256}
                  />
                }
                isEmpty={() => salesData.length === 0}
              >
                {() => (
                  <Chart
                    type="bar"
                    data={salesData}
                    highlightIndex={todayIndex >= 0 ? todayIndex : undefined}
                    highlightTooltip
                    formatValue={ngnShort}
                    yAxis
                    height={256}
                    label="Gross sales this week"
                  />
                )}
              </QueryState>
            </Stack>

            {/* Best / lowest selling item, real (GET /owner/reports/sales/items top/lowest). Honest
                "—/No sales yet" when the window has no paid sales. 2-across on tablet/desktop,
                stacked on phone (Figma mobile 2045:6961). */}
            <Grid cols={{ base: 1, md: 2 }} gap={4}>
              <SellerCard
                caption="Best selling item"
                name={bestSeller?.name ?? '—'}
                sub={bestSeller ? sellerSub(bestSeller) : 'No sales in this period yet'}
              />
              <SellerCard
                caption="Lowest selling item"
                name={lowestSeller?.name ?? '—'}
                sub={lowestSeller ? sellerSub(lowestSeller) : 'No sales in this period yet'}
              />
            </Grid>
            </Stack>
          )}
        </QueryState>
      </Stack>
    </Box>
  )
}

function dayLabel(day: string): string {
  return new Date(day).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}

/** The label of the highest-grossing day in the period (Figma "Busiest day: …"). */
function busiestDay(points: ReadonlyArray<{ day: string; gross: { amount: string | number } }>): string | null {
  if (points.length === 0) return null
  const top = points.reduce((a, b) => (Number(b.gross.amount) > Number(a.gross.amount) ? b : a))
  return new Date(top.day).toLocaleDateString('en-NG', { weekday: 'short', day: 'numeric', month: 'short' })
}

/** A signed percent delta → the stat card's trend text, e.g. "+15.5% vs prev. period". */
function deltaText(pct: SummaryDelta['gross'] | undefined, suffix: string): string | undefined {
  if (pct === null || pct === undefined) return undefined
  const sign = pct > 0 ? '+' : ''
  return `${sign}${pct.toFixed(1)}% ${suffix}`
}

/** Map a signed delta to the StatCard trend arrow direction. */
function deltaDir(pct: SummaryDelta['gross'] | undefined): 'up' | 'down' | 'neutral' {
  if (pct === null || pct === undefined || pct === 0) return 'neutral'
  return pct > 0 ? 'up' : 'down'
}
