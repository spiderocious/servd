import type { Money } from '@servd/core'

/** The report windows shared across every report screen. */
export type ReportRange = 'today' | '7d' | '30d' | '90d' | 'mtd'

/** FLAG-21: period summary. The itemized payments list still has no endpoint — Finance → Sales
 * (`GET /owner/orders`) is the real archive. */
export interface SummaryView {
  orders: number
  paidOrders: number
  voidedOrders: number
  gross: Money
  tax: Money
  serviceCharge: Money
  discount: Money
  /** #19: total refunded in the window (attributed refund lines). Real, from the API. */
  refunds: Money
  paidGross: Money
  /** #19: paidGross − refunds (money actually kept). Real, from the API. */
  net: Money
  from: string
  to: string
}

/** One day of the real sales chart — day-level only, never month/item/category. */
export interface SalesPoint {
  day: string
  orders: number
  gross: Money
}

/** One payment method's share of the mix. */
export interface PaymentSlice {
  method: string
  payments: number
  amount: Money
  fee: Money
}

/** One line of the real itemized payments history (`GET /owner/reports/payments/items`, #18) — the
 * "trace any sale back to a table" archive. `orderRef` is null for non-order payments; card last-4 /
 * bank name are NOT persisted, so only `methodLabel` (method + coarse channel) is shown. */
export interface PaymentItem {
  id: string
  ref: string
  orderId: string | null
  orderRef: string | null
  method: string
  channel: string | null
  methodLabel: string
  provider: string
  amount: Money
  fee: Money
  status: string
  createdAt: string
  paidAt: string | null
}

/** Headline waiter-call totals. */
export interface WaiterCallsView {
  calls: number
  completed: number
  cancelled: number
  avgResponseSeconds: number
  withinTwoMin: number
  withinTwoMinPct: number
  from: string
  to: string
}

/** One menu item's sales over the window. */
export interface ItemSales {
  itemId: string
  name: string
  /** #17: the item's current category name; null if the item was deleted. */
  categoryName: string | null
  qty: number
  orders: number
  gross: Money
  /** #19: amount refunded against this item in the window (real, from the API). */
  refund: Money
  /** #19: qty attributed to full-line refunds. */
  refundedQty: number
  /** #19: gross − refund (real, from the API). */
  net: Money
}

/** `GET /owner/reports/sales/items?top=N` — best-selling first; `top`/`lowest` are convenience
 * slices, `null` when the period has no sales. */
export interface ItemSalesView {
  items: ItemSales[]
  top: ItemSales | null
  lowest: ItemSales | null
  from: string
  to: string
}

/** Average kitchen prep time over the window (GET /owner/reports/prep-time). `readyTickets` is the
 * sample size — 0 means no completed tickets yet, so the Summary card shows an honest "—". */
export interface PrepTimeView {
  readyTickets: number
  avgPrepSeconds: number
  from: string
  to: string
}

/** One waiter's handled-call stats, from `GET /owner/reports/waiter-calls/breakdown`. */
export interface WaiterCallStat {
  waiterId: string
  name: string
  calls: number
  completed: number
  avgResponseSeconds: number
}

/** One call-reason's volume. `reasonId` is `''` / label "Unspecified" when the guest picked none. */
export interface ReasonStat {
  reasonId: string
  label: string
  calls: number
  completed: number
}

export interface WaiterCallsBreakdown {
  byWaiter: WaiterCallStat[]
  byReason: ReasonStat[]
  from: string
  to: string
}

/** `GET /owner/reports/summary/compare` — current window alongside the preceding equal-length
 * window, plus signed % deltas. A delta is `null` when the previous base was zero (render "—"). */
export interface SummaryComparison {
  current: SummaryView
  previous: SummaryView
  deltas: SummaryDelta
}

export interface SummaryDelta {
  orders: number | null
  paidGross: number | null
  gross: number | null
}

/* ── Sample-data shapes (no real endpoint yet; honestly disclosed on-screen) ───────────────────── */

export type OrderChannel = 'dine-in' | 'counter'

/** One row of the per-order itemized archive (`GET /owner/reports/orders`, sample data). */
export interface OrderRow {
  id: string
  table: string
  channel: OrderChannel
  date: string
  items: number
  subtotal: Money
  vat: Money
  service: Money
  total: Money
  payment: string
}

/** The per-order report page: headline tiles + the itemized rows. */
export interface OrdersReport {
  stats: { title: string; value: string; delta?: string; sub?: string }[]
  rows: OrderRow[]
  total: number
}

export type CallStatus = 'progress' | 'done' | 'passed'

export interface CallEvent {
  label: string
  time: string
  kind: 'brand' | 'green' | 'amber' | 'grey'
}

/** PDF export job (note-01 #11). POST an export endpoint → 202 with this shape; poll
 * `GET /owner/reports/exports/:id` until `status === 'ready'` for `downloadUrl`. */
export type ExportStatus = 'queued' | 'processing' | 'ready' | 'failed'

export interface ReportExportJob {
  id: string
  reportKind: string
  reportTitle: string
  rangeCode: string
  status: ExportStatus
  downloadUrl: string | null
  errorCode: string | null
  requestedAt: string
  completedAt: string | null
}

/** Which report an export button fires — maps to the POST endpoint in `use-report-export.ts`. */
export type ExportKind = 'summary' | 'item_sales' | 'payments' | 'waiter_calls' | 'prep_time'

/** One individual waiter-call record (`GET /owner/reports/waiter-calls/requests`, sample data). */
export interface CallRequest {
  id: string
  time: string
  table: string
  reason: string
  note: string
  by: string
  response: string
  status: CallStatus
  slow?: boolean
  guests: string
  events: CallEvent[]
}
