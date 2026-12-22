/**
 * Mock fixtures for the staff order board (owner Orders screen + kitchen/waiter later).
 *
 *   GET  /staff/branches/:id/orders    → OrderView[]
 *   GET  /staff/branches/:id/tickets   → TicketView[]
 *   POST /staff/tickets/:id/start      → TicketView   (new → preparing; order → preparing)
 *   POST /staff/tickets/:id/ready      → TicketView   (preparing → ready; order → ready)
 *   POST /staff/orders/:id/serve       → OrderView    (ready → served)
 *   POST /staff/orders/:id/bump-prep   → OrderView    ({ addMinutes } bumps prepTargetMinutes)
 *   POST /staff/orders/:id/void        → OrderView    (any non-terminal → voided)
 *   POST /staff/payments/cash          → OrderView    ({ orderId } → paymentState paid)
 *
 * State is in-module and mutable so the board's optimistic/refetch cycle behaves like the real API
 * within a session. Times are relative to load so prep timers and "x min ago" read live. The seed
 * covers every stage: incoming, preparing (one over its target), ready, served.
 */
import type { Money } from '@servd/core'

import { registerMocks, mockError, type MockContext } from '../mock-registry'

type OrderStatus = 'incoming' | 'preparing' | 'ready' | 'served' | 'voided'

interface OrderLineView {
  id: string
  itemId: string
  itemName: string
  variationLabel: string | null
  sideLabels: string[]
  qty: number
  unitPrice: Money
  lineTotal: Money
  note: string | null
}

interface OrderView {
  id: string
  ref: string
  branchId: string
  tableId: string | null
  sessionId: string | null
  status: OrderStatus
  paymentState: 'unpaid' | 'paid'
  paymentMode: string
  subtotal: Money
  discount: Money
  serviceCharge: Money
  taxTotal: Money
  total: Money
  prepTargetMinutes: number
  note: string | null
  guestName: string | null
  lines: OrderLineView[]
  placedAt: string
  startedAt: string | null
  readyAt: string | null
  servedAt: string | null
  voidedAt: string | null
}

interface TicketLineView {
  orderLineId: string
  itemName: string
  variationLabel: string | null
  sideLabels: string[]
  qty: number
  note: string | null
  done: boolean
  /** ISO timestamp the line was marked done, or null (kitchen board per-dish elapsed). */
  doneAt: string | null
}

interface TicketView {
  id: string
  orderId: string
  orderRef: string
  tableId: string | null
  status: 'new' | 'preparing' | 'ready'
  late: boolean
  note: string | null
  lines: TicketLineView[]
  placedAt: string
  targetAt: string
  startedAt: string | null
  readyAt: string | null
  /** The station this ticket is routed to, or null if unrouted (kitchen board station picker). */
  stationId: string | null
}

interface StationView {
  id: string
  branchId: string
  name: string
  sortOrder: number
}

// ── Helpers ───────────────────────────────────────────────────────────────────────────────────────

const BRANCH_ID = 'br_victoria_island_01'

function ngn(minor: number): Money {
  return { amount: minor, currency: 'Naira', currencyCode: 'NGN' }
}

/** `n` minutes before load, as an ISO string. */
function minsAgo(n: number): string {
  return new Date(Date.now() - n * 60_000).toISOString()
}

/** `n` minutes after load, as an ISO string. */
function minsAhead(n: number): string {
  return new Date(Date.now() + n * 60_000).toISOString()
}

let lineSeq = 0
function line(
  itemName: string,
  qty: number,
  unitMinor: number,
  opts: { variation?: string; sides?: string[]; note?: string } = {},
): OrderLineView {
  lineSeq += 1
  return {
    id: `ol_${lineSeq}`,
    itemId: `item_${lineSeq}`,
    itemName,
    variationLabel: opts.variation ?? null,
    sideLabels: opts.sides ?? [],
    qty,
    unitPrice: ngn(unitMinor),
    lineTotal: ngn(unitMinor * qty),
    note: opts.note ?? null,
  }
}

function money(lines: OrderLineView[]): Pick<OrderView, 'subtotal' | 'serviceCharge' | 'taxTotal' | 'total' | 'discount'> {
  const subtotal = lines.reduce((s, l) => s + Number(l.lineTotal.amount), 0)
  const serviceCharge = Math.round(subtotal * 0.05)
  const taxTotal = Math.round(subtotal * 0.075)
  return {
    subtotal: ngn(subtotal),
    discount: ngn(0),
    serviceCharge: ngn(serviceCharge),
    taxTotal: ngn(taxTotal),
    total: ngn(subtotal + serviceCharge + taxTotal),
  }
}

// ── Seed ────────────────────────────────────────────────────────────────────────────────────────

const o1Lines = [
  line('Jollof rice & chicken', 2, 350000, { sides: ['Extra plantain'] }),
  line('Chapman', 2, 250000),
]
const o2Lines = [
  line('Catfish peppersoup', 1, 650000, { variation: 'Spicy' }),
  line('Pounded yam', 1, 150000),
]
const o3Lines = [line('Beef suya', 3, 450000, { note: 'Extra yaji on the side' })]
const o4Lines = [line('Grilled tilapia', 2, 480000, { sides: ['Jollof rice'] })]
const o5Lines = [line('Fried rice & turkey', 1, 520000), line('Zobo', 1, 150000)]

const ORDERS: OrderView[] = [
  {
    id: 'ord_01', ref: 'SV-2491', branchId: BRANCH_ID, tableId: 'tbl_01', sessionId: 'sess_01',
    status: 'incoming', paymentState: 'unpaid', paymentMode: 'pay_at_table',
    ...money(o1Lines), prepTargetMinutes: 20, note: 'No onions in the jollof, allergy.', guestName: 'Ada',
    lines: o1Lines, placedAt: minsAgo(2), startedAt: null, readyAt: null, servedAt: null, voidedAt: null,
  },
  {
    id: 'ord_02', ref: 'SV-2490', branchId: BRANCH_ID, tableId: 'tbl_03', sessionId: 'sess_02',
    status: 'incoming', paymentState: 'paid', paymentMode: 'card',
    ...money(o2Lines), prepTargetMinutes: 25, note: null, guestName: null,
    lines: o2Lines, placedAt: minsAgo(5), startedAt: null, readyAt: null, servedAt: null, voidedAt: null,
  },
  {
    id: 'ord_03', ref: 'SV-2489', branchId: BRANCH_ID, tableId: 'tbl_02', sessionId: 'sess_03',
    status: 'preparing', paymentState: 'paid', paymentMode: 'transfer',
    ...money(o3Lines), prepTargetMinutes: 15, note: null, guestName: 'Tunde',
    lines: o3Lines, placedAt: minsAgo(22), startedAt: minsAgo(19), readyAt: null, servedAt: null, voidedAt: null,
  },
  {
    id: 'ord_04', ref: 'SV-2488', branchId: BRANCH_ID, tableId: 'tbl_04', sessionId: 'sess_04',
    status: 'ready', paymentState: 'paid', paymentMode: 'card',
    ...money(o4Lines), prepTargetMinutes: 20, note: null, guestName: null,
    lines: o4Lines, placedAt: minsAgo(28), startedAt: minsAgo(25), readyAt: minsAgo(4), servedAt: null, voidedAt: null,
  },
  {
    id: 'ord_05', ref: 'SV-2487', branchId: BRANCH_ID, tableId: 'tbl_05', sessionId: 'sess_05',
    status: 'served', paymentState: 'paid', paymentMode: 'card',
    ...money(o5Lines), prepTargetMinutes: 20, note: null, guestName: null,
    lines: o5Lines, placedAt: minsAgo(52), startedAt: minsAgo(49), readyAt: minsAgo(34), servedAt: minsAgo(30), voidedAt: null,
  },
]

function ticketLines(lines: OrderLineView[]): TicketLineView[] {
  return lines.map((l) => ({
    orderLineId: l.id,
    itemName: l.itemName,
    variationLabel: l.variationLabel,
    sideLabels: l.sideLabels,
    qty: l.qty,
    note: l.note,
    done: false,
    doneAt: null,
  }))
}

/** Tickets exist for the kitchen-bound orders (incoming + preparing + ready). Served order's ticket
 * is dropped once served, matching the real board (the served tab reads from the order, not a ticket). */
const TICKETS: TicketView[] = [
  {
    id: 'tkt_01', orderId: 'ord_01', orderRef: 'SV-2491', tableId: 'tbl_01', status: 'new', late: false,
    note: 'No onions in the jollof, allergy.', lines: ticketLines(o1Lines),
    placedAt: minsAgo(2), targetAt: minsAhead(18), startedAt: null, readyAt: null, stationId: null,
  },
  {
    id: 'tkt_02', orderId: 'ord_02', orderRef: 'SV-2490', tableId: 'tbl_03', status: 'new', late: false,
    note: null, lines: ticketLines(o2Lines),
    placedAt: minsAgo(5), targetAt: minsAhead(20), startedAt: null, readyAt: null, stationId: null,
  },
  {
    id: 'tkt_03', orderId: 'ord_03', orderRef: 'SV-2489', tableId: 'tbl_02', status: 'preparing', late: true,
    note: null, lines: ticketLines(o3Lines),
    placedAt: minsAgo(22), targetAt: minsAgo(4), startedAt: minsAgo(19), readyAt: null, stationId: null,
  },
  {
    id: 'tkt_04', orderId: 'ord_04', orderRef: 'SV-2488', tableId: 'tbl_04', status: 'ready', late: false,
    note: null, lines: ticketLines(o4Lines),
    placedAt: minsAgo(28), targetAt: minsAgo(8), startedAt: minsAgo(25), readyAt: minsAgo(4), stationId: null,
  },
]

/** Kitchen stations for the branch (routable from the Orders board, managed on the Dashboard). */
const STATIONS: StationView[] = [
  { id: 'stn_grill_01', branchId: BRANCH_ID, name: 'Grill', sortOrder: 0 },
  { id: 'stn_fry_02', branchId: BRANCH_ID, name: 'Fry station', sortOrder: 1 },
  { id: 'stn_plating_03', branchId: BRANCH_ID, name: 'Plating', sortOrder: 2 },
]
let stationSeq = STATIONS.length

/** Staff-reachable table list for the branch (real labels on the kitchen/waiter boards). */
const STAFF_TABLES = [
  { id: 'tbl_01', label: 'Table 1' },
  { id: 'tbl_02', label: 'Table 2' },
  { id: 'tbl_03', label: 'Table 3' },
  { id: 'tbl_04', label: 'Table 4' },
  { id: 'tbl_05', label: 'Table 5' },
]

// ── Mutators ──────────────────────────────────────────────────────────────────────────────────────

function orderOr404(id: string): OrderView {
  const o = ORDERS.find((x) => x.id === id)
  if (!o) throw mockError({ status: 404, code: 'SV-ORDER-404', message: 'Order not found.' })
  return o
}

function ticketOr404(id: string): TicketView {
  const t = TICKETS.find((x) => x.id === id)
  if (!t) throw mockError({ status: 404, code: 'SV-TICKET-404', message: 'Ticket not found.' })
  return t
}

// ── Handlers ──────────────────────────────────────────────────────────────────────────────────────

registerMocks([
  {
    // Return a fresh array (and shallow-cloned orders) each call so react-query sees a new reference
    // after an in-place mutation and re-renders the board. Honors the optional ?from=&to= placed_at
    // window (note-2 #30) so the owner's date filter is exercised in mock: the seeded orders are all
    // "today", so picking a past day correctly yields an empty board.
    method: 'GET',
    pattern: '/staff/branches/:branchId/orders',
    handler: ({ path }: MockContext): OrderView[] => {
      const q = new URLSearchParams((path.split('?')[1] ?? ''))
      const from = q.get('from')
      const to = q.get('to')
      return ORDERS.filter((o) => {
        if (from && o.placedAt < from) return false
        if (to && o.placedAt > to) return false
        return true
      }).map((o) => ({ ...o }))
    },
  },
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/tickets',
    handler: (): TicketView[] => TICKETS.map((t) => ({ ...t })),
  },
  {
    method: 'POST',
    pattern: '/staff/tickets/:id/start',
    handler: ({ params }: MockContext): TicketView => {
      const t = ticketOr404(params.id ?? '')
      t.status = 'preparing'
      t.startedAt = new Date().toISOString()
      const o = ORDERS.find((x) => x.id === t.orderId)
      if (o && o.status === 'incoming') {
        o.status = 'preparing'
        o.startedAt = t.startedAt
      }
      return t
    },
  },
  {
    method: 'POST',
    pattern: '/staff/tickets/:id/ready',
    handler: ({ params }: MockContext): TicketView => {
      const t = ticketOr404(params.id ?? '')
      t.status = 'ready'
      t.readyAt = new Date().toISOString()
      const o = ORDERS.find((x) => x.id === t.orderId)
      if (o && (o.status === 'preparing' || o.status === 'incoming')) {
        o.status = 'ready'
        o.readyAt = t.readyAt
      }
      return t
    },
  },
  {
    method: 'POST',
    pattern: '/staff/orders/:id/serve',
    handler: ({ params }: MockContext): OrderView => {
      const o = orderOr404(params.id ?? '')
      o.status = 'served'
      o.servedAt = new Date().toISOString()
      return o
    },
  },
  {
    method: 'POST',
    pattern: '/staff/orders/:id/bump-prep',
    handler: ({ params, body }: MockContext): OrderView => {
      const o = orderOr404(params.id ?? '')
      const add = Number((body as { addMinutes?: number } | null)?.addMinutes ?? 5)
      o.prepTargetMinutes += Number.isFinite(add) ? add : 5
      return o
    },
  },
  {
    method: 'POST',
    pattern: '/staff/orders/:id/void',
    handler: ({ params }: MockContext): OrderView => {
      const o = orderOr404(params.id ?? '')
      o.status = 'voided'
      o.voidedAt = new Date().toISOString()
      return o
    },
  },
  {
    method: 'POST',
    pattern: '/staff/payments/cash',
    handler: ({ body }: MockContext): OrderView => {
      const orderId = (body as { orderId?: string } | null)?.orderId ?? ''
      const o = orderOr404(orderId)
      o.paymentState = 'paid'
      o.paymentMode = 'cash'
      return o
    },
  },

  // ── Kitchen board: per-line done toggle + station routing ────────────────────────────────────
  {
    method: 'POST',
    pattern: '/staff/tickets/:id/lines/:lineId/done',
    handler: ({ params }: MockContext): TicketView => {
      const t = ticketOr404(params.id ?? '')
      const line = t.lines.find((l) => l.orderLineId === params.lineId)
      if (!line) throw mockError({ status: 404, code: 'SV-TICKET-LINE-404', message: 'Line not found.' })
      line.done = !line.done
      line.doneAt = line.done ? new Date().toISOString() : null
      return t
    },
  },
  {
    method: 'POST',
    pattern: '/staff/tickets/:id/station',
    handler: ({ params, body }: MockContext): TicketView => {
      const t = ticketOr404(params.id ?? '')
      t.stationId = (body as { stationId?: string | null } | null)?.stationId ?? null
      return t
    },
  },

  // ── Kitchen board: staff-reachable table labels ──────────────────────────────────────────────
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/tables',
    handler: (): { id: string; label: string }[] => STAFF_TABLES.map((t) => ({ ...t })),
  },

  // ── Dashboard: stations CRUD ─────────────────────────────────────────────────────────────────
  {
    method: 'GET',
    pattern: '/staff/branches/:branchId/stations',
    handler: ({ params }: MockContext): StationView[] =>
      STATIONS.filter((s) => s.branchId === params.branchId || params.branchId === undefined).map((s) => ({ ...s })),
  },
  {
    method: 'POST',
    pattern: '/staff/branches/:branchId/stations',
    handler: ({ params, body }: MockContext): StationView => {
      const input = (body ?? {}) as { name?: string; sortOrder?: number }
      if (!input.name?.trim()) {
        throw mockError({ status: 400, code: 'SV-STATION-400', message: 'A station needs a name.' })
      }
      const station: StationView = {
        id: `stn_new_${++stationSeq}`,
        branchId: params.branchId ?? BRANCH_ID,
        name: input.name.trim(),
        sortOrder: input.sortOrder ?? STATIONS.length,
      }
      STATIONS.push(station)
      return { ...station }
    },
  },
  {
    method: 'PATCH',
    pattern: '/staff/stations/:id',
    handler: ({ params, body }: MockContext): StationView => {
      const s = STATIONS.find((x) => x.id === params.id)
      if (!s) throw mockError({ status: 404, code: 'SV-STATION-404', message: 'Station not found.' })
      const input = (body ?? {}) as { name?: string; sortOrder?: number }
      if (input.name !== undefined) s.name = input.name
      if (input.sortOrder !== undefined) s.sortOrder = input.sortOrder
      return { ...s }
    },
  },
  {
    method: 'DELETE',
    pattern: '/staff/stations/:id',
    handler: ({ params }: MockContext): null => {
      const i = STATIONS.findIndex((x) => x.id === params.id)
      if (i >= 0) STATIONS.splice(i, 1)
      return null
    },
  },
])
