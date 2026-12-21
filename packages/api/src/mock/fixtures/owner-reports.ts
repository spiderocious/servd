/**
 * Mock fixtures for the owner **reports** screens (Overview / Sales / Payments / Waiter calls —
 * FLAG-21 read-only roll-ups).
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`). All GET; several are called with a `?range=`
 * query string (today | 7d | 30d | 90d | mtd). The mock registry's `matchRoute` strips the query
 * before matching (`path.split('?')[0]`), so the patterns below are registered WITHOUT `?range=`
 * and answer every range with the same representative dataset — fine for mock:
 *   GET /owner/reports/summary                 → SummaryView
 *   GET /owner/reports/summary/compare         → SummaryComparison
 *   GET /owner/reports/sales                   → SalesPoint[]   (~7 days ending today)
 *   GET /owner/reports/sales/items             → ItemSalesView
 *   GET /owner/reports/payments                → PaymentSlice[]
 *   GET /owner/reports/waiter-calls            → WaiterCallsView
 *   GET /owner/reports/waiter-calls/breakdown  → WaiterCallsBreakdown
 *
 * Shape sources mirrored exactly (re-declared locally — these view types are NOT in `@servd/core`
 * yet; only `Money` is imported from core):
 *   - frontend/src/features/owner/types/reports.ts (SummaryView, SalesPoint, PaymentSlice,
 *     WaiterCallsView, ItemSales, ItemSalesView, WaiterCallStat, ReasonStat, WaiterCallsBreakdown,
 *     SummaryComparison, SummaryDelta).
 *
 * Data: a single representative ~7-day window. Sales points are computed relative to `new Date()`
 * so the "today" column highlights correctly; dish names match owner-menu-groups.ts.
 */

import type { Money } from '@servd/core'

import { registerMocks } from '../mock-registry'

// ── View types (mirror frontend/src/features/owner/types/reports.ts verbatim) ────────────────────

interface SummaryView {
  orders: number
  paidOrders: number
  voidedOrders: number
  gross: Money
  tax: Money
  serviceCharge: Money
  discount: Money
  /** #19: total refunded in the window. */
  refunds: Money
  paidGross: Money
  /** #19: paidGross − refunds. */
  net: Money
  from: string
  to: string
}

interface SalesPoint {
  day: string
  orders: number
  gross: Money
}

interface PaymentSlice {
  method: string
  payments: number
  amount: Money
  fee: Money
}

interface WaiterCallsView {
  calls: number
  completed: number
  cancelled: number
  avgResponseSeconds: number
  withinTwoMin: number
  withinTwoMinPct: number
  from: string
  to: string
}

interface ItemSales {
  itemId: string
  name: string
  /** #17: the item's current category; null if the item was deleted. */
  categoryName: string | null
  qty: number
  orders: number
  gross: Money
  /** #19: refunded against this item in the window. */
  refund: Money
  refundedQty: number
  /** #19: gross − refund. */
  net: Money
}

interface ItemSalesView {
  items: ItemSales[]
  top: ItemSales | null
  lowest: ItemSales | null
  from: string
  to: string
}

interface WaiterCallStat {
  waiterId: string
  name: string
  calls: number
  completed: number
  avgResponseSeconds: number
}

interface ReasonStat {
  reasonId: string
  label: string
  calls: number
  completed: number
}

interface WaiterCallsBreakdown {
  byWaiter: WaiterCallStat[]
  byReason: ReasonStat[]
  from: string
  to: string
}

interface SummaryDelta {
  orders: number | null
  paidGross: number | null
  gross: number | null
}

interface SummaryComparison {
  current: SummaryView
  previous: SummaryView
  deltas: SummaryDelta
}

interface OrderRow {
  id: string
  table: string
  channel: 'dine-in' | 'counter'
  date: string
  items: number
  subtotal: Money
  vat: Money
  service: Money
  total: Money
  payment: string
}

interface OrdersReport {
  stats: { title: string; value: string; delta?: string; sub?: string }[]
  rows: OrderRow[]
  total: number
}

interface CallEvent {
  label: string
  time: string
  kind: 'brand' | 'green' | 'amber' | 'grey'
}

interface CallRequest {
  id: string
  time: string
  table: string
  reason: string
  note: string
  by: string
  response: string
  status: 'progress' | 'done' | 'passed'
  slow?: boolean
  guests: string
  events: CallEvent[]
}

// ── Helpers ─────────────────────────────────────────────────────────────────────────────────────

/** NGN minor units (kobo) → the standard backend Money shape. */
function ngn(minor: number): Money {
  return { amount: minor, currency: 'Naira', currencyCode: 'NGN' }
}

/** Midnight (UTC) `n` days before today, as an ISO date-time string. */
function daysAgo(n: number): Date {
  const d = new Date()
  d.setUTCHours(0, 0, 0, 0)
  d.setUTCDate(d.getUTCDate() - n)
  return d
}

/** YYYY-MM-DD for a date — the day granularity SalesPoint uses. */
function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

// ── Window bounds (last 7 days, ending now) ──────────────────────────────────────────────────────

const FROM = daysAgo(6).toISOString()
const TO = new Date().toISOString()
// The preceding equal-length window, for the compare endpoint.
const PREV_FROM = daysAgo(13).toISOString()
const PREV_TO = daysAgo(7).toISOString()

// ── Summary ────────────────────────────────────────────────────────────────────────────────────

const SUMMARY: SummaryView = {
  orders: 342,
  paidOrders: 318,
  voidedOrders: 24,
  gross: ngn(128450000), // ₦1,284,500.00
  tax: ngn(9633750), // ₦96,337.50 (7.5% VAT-ish)
  serviceCharge: ngn(12845000), // ₦128,450.00 (10%)
  discount: ngn(4120000), // ₦41,200.00
  refunds: ngn(1280000), // ₦12,800.00
  paidGross: ngn(119380000), // ₦1,193,800.00
  net: ngn(118100000), // paidGross − refunds
  from: FROM,
  to: TO,
}

const PREV_SUMMARY: SummaryView = {
  orders: 298,
  paidOrders: 271,
  voidedOrders: 27,
  gross: ngn(111200000), // ₦1,112,000.00
  tax: ngn(8340000),
  serviceCharge: ngn(11120000),
  discount: ngn(3680000),
  refunds: ngn(940000),
  paidGross: ngn(102640000), // ₦1,026,400.00
  net: ngn(101700000),
  from: PREV_FROM,
  to: PREV_TO,
}

/** Signed % change from previous → current, or null when the previous base was zero. */
function pctDelta(current: number, previous: number): number | null {
  if (previous === 0) return null
  return Math.round(((current - previous) / previous) * 1000) / 10
}

const SUMMARY_COMPARISON: SummaryComparison = {
  current: SUMMARY,
  previous: PREV_SUMMARY,
  deltas: {
    orders: pctDelta(SUMMARY.orders, PREV_SUMMARY.orders),
    paidGross: pctDelta(
      SUMMARY.paidGross.amount as number,
      PREV_SUMMARY.paidGross.amount as number,
    ),
    gross: pctDelta(SUMMARY.gross.amount as number, PREV_SUMMARY.gross.amount as number),
  },
}

// ── Sales (one point per day, ~7 days ending today) ──────────────────────────────────────────────

/** [daysBack, orders, grossKobo] — index 0 is today so "today" highlighting is exercised. */
const SALES_SHAPE: Array<[number, number, number]> = [
  [0, 54, 21240000], // today — ₦212,400.00
  [1, 61, 23880000],
  [2, 47, 17650000],
  [3, 58, 22010000],
  [4, 39, 14320000],
  [5, 44, 16780000],
  [6, 39, 12570000],
]

const SALES: SalesPoint[] = SALES_SHAPE.map(([back, orders, grossKobo]) => ({
  day: isoDate(daysAgo(back)),
  orders,
  gross: ngn(grossKobo),
}))
  // Oldest → newest, so the chart reads left-to-right with today last.
  .reverse()

// ── Item sales (best-first) ──────────────────────────────────────────────────────────────────────

const ITEM_SALES: ItemSales[] = [
  { itemId: 'mi_jollof_chicken', name: 'Jollof rice & chicken', categoryName: 'Mains', qty: 186, orders: 171, gross: ngn(8928000), refund: ngn(0), refundedQty: 0, net: ngn(8928000) },
  { itemId: 'mi_suya', name: 'Beef suya', categoryName: 'Mains', qty: 142, orders: 118, gross: ngn(6390000), refund: ngn(0), refundedQty: 0, net: ngn(6390000) },
  { itemId: 'mi_catfish_pepsoup', name: 'Catfish peppersoup', categoryName: 'Mains', qty: 97, orders: 94, gross: ngn(6305000), refund: ngn(0), refundedQty: 0, net: ngn(6305000) },
  { itemId: 'mi_pounded_yam_egusi', name: 'Pounded yam & egusi', categoryName: 'Mains', qty: 78, orders: 76, gross: ngn(4680000), refund: ngn(0), refundedQty: 0, net: ngn(4680000) },
  { itemId: 'mi_grilled_tilapia', name: 'Grilled tilapia', categoryName: 'Mains', qty: 52, orders: 51, gross: ngn(4420000), refund: ngn(0), refundedQty: 0, net: ngn(4420000) },
  { itemId: 'mi_fried_rice', name: 'Fried rice & turkey', categoryName: 'Mains', qty: 69, orders: 64, gross: ngn(3588000), refund: ngn(0), refundedQty: 0, net: ngn(3588000) },
  { itemId: 'mi_chapman', name: 'Chapman', categoryName: 'Drinks', qty: 124, orders: 88, gross: ngn(3100000), refund: ngn(0), refundedQty: 0, net: ngn(3100000) },
  { itemId: 'mi_zobo', name: 'Zobo', categoryName: 'Drinks', qty: 83, orders: 61, gross: ngn(1245000), refund: ngn(0), refundedQty: 0, net: ngn(1245000) },
]

const ITEM_SALES_VIEW: ItemSalesView = {
  items: ITEM_SALES,
  top: ITEM_SALES[0] ?? null,
  lowest: ITEM_SALES[ITEM_SALES.length - 1] ?? null,
  from: FROM,
  to: TO,
}

// ── Payments (method mix) ────────────────────────────────────────────────────────────────────────

const PAYMENTS: PaymentSlice[] = [
  { method: 'Card', payments: 164, amount: ngn(61420000), fee: ngn(921300) }, // ₦614,200.00, ~1.5% fee
  { method: 'Transfer', payments: 98, amount: ngn(38240000), fee: ngn(191200) }, // ₦382,400.00
  { method: 'Cash', payments: 41, amount: ngn(14870000), fee: ngn(0) }, // ₦148,700.00
  { method: 'USSD', payments: 15, amount: ngn(4850000), fee: ngn(48500) }, // ₦48,500.00
]

// ── Waiter calls ──────────────────────────────────────────────────────────────────────────────────

const WAITER_CALLS: WaiterCallsView = {
  calls: 213,
  completed: 197,
  cancelled: 16,
  avgResponseSeconds: 74,
  withinTwoMin: 168,
  withinTwoMinPct: 78.9,
  from: FROM,
  to: TO,
}

const WAITER_CALLS_BREAKDOWN: WaiterCallsBreakdown = {
  byWaiter: [
    { waiterId: 'st_ngozi_01', name: 'Ngozi Okafor', calls: 72, completed: 69, avgResponseSeconds: 61 },
    { waiterId: 'st_tunde_02', name: 'Tunde Bakare', calls: 58, completed: 54, avgResponseSeconds: 70 },
    { waiterId: 'st_amaka_03', name: 'Amaka Eze', calls: 49, completed: 44, avgResponseSeconds: 83 },
    { waiterId: 'st_bola_04', name: 'Bola Adewale', calls: 34, completed: 30, avgResponseSeconds: 92 },
  ],
  byReason: [
    { reasonId: 'rsn_bill', label: 'Bring the bill', calls: 81, completed: 78 },
    { reasonId: 'rsn_order', label: 'Take an order', calls: 64, completed: 60 },
    { reasonId: 'rsn_water', label: 'Water refill', calls: 37, completed: 35 },
    { reasonId: 'rsn_help', label: 'Need help', calls: 19, completed: 16 },
    { reasonId: '', label: 'Unspecified', calls: 12, completed: 8 },
  ],
  from: FROM,
  to: TO,
}

// ── Sales by order (sample data; no real per-order itemized endpoint yet) ─────────────────────────

const ORDERS_REPORT: OrdersReport = {
  stats: [
    { title: 'Orders', value: '412', delta: '6.2%', sub: 'Paid orders in the period' },
    { title: 'Average order value', value: '₦12,719', delta: '5.8%', sub: 'Incl. VAT and service charge' },
    { title: 'Items per order', value: '3.1', sub: 'On average' },
    { title: 'Largest order', value: '₦86,400', sub: '#SV-2468 · VIP 1 · 2 Dec' },
  ],
  total: 412,
  rows: [
    { id: 'SV-2481', table: 'Table 4', channel: 'dine-in', date: '4 Dec · 9:42 pm', items: 4, subtotal: ngn(1840000), vat: ngn(138000), service: ngn(92000), total: ngn(2070000), payment: 'Card' },
    { id: 'SV-2480', table: 'VIP 1', channel: 'dine-in', date: '4 Dec · 9:15 pm', items: 7, subtotal: ngn(5280000), vat: ngn(396000), service: ngn(264000), total: ngn(5940000), payment: 'Transfer' },
    { id: 'SV-2479', table: 'Table 1', channel: 'dine-in', date: '4 Dec · 8:58 pm', items: 2, subtotal: ngn(960000), vat: ngn(72000), service: ngn(48000), total: ngn(1080000), payment: 'USSD' },
    { id: 'SV-2477', table: 'Bar 1', channel: 'counter', date: '4 Dec · 8:07 pm', items: 1, subtotal: ngn(320000), vat: ngn(24000), service: ngn(16000), total: ngn(360000), payment: 'Cash' },
    { id: 'SV-2476', table: 'Table 5', channel: 'dine-in', date: '4 Dec · 7:46 pm', items: 7, subtotal: ngn(2640000), vat: ngn(198000), service: ngn(132000), total: ngn(2970000), payment: 'Card' },
    { id: 'SV-2475', table: 'Table 3', channel: 'dine-in', date: '4 Dec · 7:20 pm', items: 2, subtotal: ngn(1120000), vat: ngn(84000), service: ngn(56000), total: ngn(1260000), payment: 'Transfer' },
    { id: 'SV-2474', table: 'Table 4', channel: 'dine-in', date: '3 Dec · 10:12 pm', items: 6, subtotal: ngn(3160000), vat: ngn(237000), service: ngn(158000), total: ngn(3555000), payment: 'Card' },
    { id: 'SV-2468', table: 'VIP 1', channel: 'dine-in', date: '2 Dec · 9:30 pm', items: 11, subtotal: ngn(7680000), vat: ngn(576000), service: ngn(384000), total: ngn(8640000), payment: 'Transfer' },
  ],
}

// ── Individual waiter-call records (sample data; no per-call-record endpoint yet) ─────────────────

const CALL_REQUESTS: CallRequest[] = [
  {
    id: 'c1', time: '7:46 pm', table: 'Table 9 · Terrace', reason: 'Order more',
    note: '“Two more Star Radler, is the catfish still available?”', by: 'Tunde Bakare',
    response: '0:38', status: 'progress', guests: '4 guests',
    events: [
      { label: 'Tunde Bakare is on the way', time: '7:46 pm', kind: 'brand' },
      { label: 'Guest pressed “Call waiter”', time: '7:46 pm', kind: 'grey' },
    ],
  },
  {
    id: 'c2', time: '7:31 pm', table: 'Table 2 · Main hall', reason: 'Get the bill',
    note: '“We’re paying by transfer, please bring the account details.”', by: 'Tunde Bakare',
    response: '2:05', status: 'done', slow: true, guests: '2 guests',
    events: [
      { label: 'Marked done by Tunde Bakare', time: '7:36 pm', kind: 'green' },
      { label: 'Answered by Tunde Bakare', time: '7:33 pm', kind: 'brand' },
      { label: 'Guest pressed “Call waiter”', time: '7:31 pm', kind: 'grey' },
    ],
  },
  {
    id: 'c3', time: '7:28 pm', table: 'VIP 1 · VIP lounge', reason: 'Something else',
    note: '“Can you dim the lights a little?”', by: 'Seyi Adeyemi',
    response: '0:42', status: 'done', guests: '6 guests',
    events: [
      { label: 'Marked done by Seyi Adeyemi', time: '7:30 pm', kind: 'green' },
      { label: 'Answered by Seyi Adeyemi', time: '7:29 pm', kind: 'brand' },
      { label: 'Guest pressed “Call waiter”', time: '7:28 pm', kind: 'grey' },
    ],
  },
  {
    id: 'c4', time: '7:19 pm', table: 'Bar 1 · Bar', reason: 'Extra plates',
    note: '', by: 'Chidi Okafor',
    response: '3:10', status: 'passed', slow: true, guests: '2 guests',
    events: [
      { label: 'Passed on by Chidi Okafor', time: '7:22 pm', kind: 'amber' },
      { label: 'Guest pressed “Call waiter”', time: '7:19 pm', kind: 'grey' },
    ],
  },
  {
    id: 'c5', time: '7:12 pm', table: 'Table 12 · Main hall', reason: 'Order more',
    note: '“Another round of small chops.”', by: 'Amaka Obi',
    response: '0:51', status: 'done', guests: '5 guests',
    events: [
      { label: 'Marked done by Amaka Obi', time: '7:16 pm', kind: 'green' },
      { label: 'Answered by Amaka Obi', time: '7:13 pm', kind: 'brand' },
      { label: 'Guest pressed “Call waiter”', time: '7:12 pm', kind: 'grey' },
    ],
  },
  {
    id: 'c6', time: '7:04 pm', table: 'Table 4 · Terrace', reason: 'Get the bill',
    note: '', by: 'Blessing Eze',
    response: '1:06', status: 'done', guests: '3 guests',
    events: [
      { label: 'Marked done by Blessing Eze', time: '7:09 pm', kind: 'green' },
      { label: 'Answered by Blessing Eze', time: '7:05 pm', kind: 'brand' },
      { label: 'Guest pressed “Call waiter”', time: '7:04 pm', kind: 'grey' },
    ],
  },
]

// ── Itemized payments (GET /owner/reports/payments/items, #18) ────────────────────────────────────
// The "By order" and "By payment method" screens list the real itemized payment history. Derived from
// the sample orders above so the order refs (#SV-2481…) line up across both reports.

interface PaymentItem {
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

const PAYMENT_ITEMS: PaymentItem[] = ORDERS_REPORT.rows.map((o, i) => {
  const at = new Date(Date.now() - (i + 1) * 47 * 60 * 1000).toISOString()
  const method = o.payment === 'Transfer' ? 'transfer' : o.payment.toLowerCase()
  return {
    id: `pay_${o.id}`,
    ref: `PAY-${o.id}`,
    orderId: `ord_${o.id}`,
    orderRef: o.id,
    method,
    channel: null,
    methodLabel: o.payment === 'Transfer' ? 'Bank transfer' : o.payment,
    provider: method === 'cash' ? 'cash' : 'mock',
    amount: o.total,
    fee: ngn(method === 'card' ? Math.round(Number(o.total.amount) * 0.015) : 0),
    status: 'successful',
    createdAt: at,
    paidAt: at,
  }
})

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  {
    method: 'GET',
    pattern: '/owner/reports/summary',
    handler: (): SummaryView => SUMMARY,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/summary/compare',
    handler: (): SummaryComparison => SUMMARY_COMPARISON,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/sales',
    handler: (): SalesPoint[] => SALES,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/sales/items',
    handler: (): ItemSalesView => ITEM_SALES_VIEW,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/payments',
    handler: (): PaymentSlice[] => PAYMENTS,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/payments/items',
    handler: (): PaymentItem[] => PAYMENT_ITEMS,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/waiter-calls',
    handler: (): WaiterCallsView => WAITER_CALLS,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/waiter-calls/breakdown',
    handler: (): WaiterCallsBreakdown => WAITER_CALLS_BREAKDOWN,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/orders',
    handler: (): OrdersReport => ORDERS_REPORT,
  },
  {
    method: 'GET',
    pattern: '/owner/reports/waiter-calls/requests',
    handler: (): CallRequest[] => CALL_REQUESTS,
  },
])
