import type { Money } from '@servd/core'

/* ── Orders (GET /staff/branches/:id/orders) ─────────────────────────────────────────────────── */

/** Real order lifecycle (order.types.go): incoming → preparing → ready → served. voided is terminal. */
export type OrderStatus = 'incoming' | 'preparing' | 'ready' | 'served' | 'voided'

export interface OrderLineView {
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

/** The full staff-facing order — the board's source of truth for status/column (the ticket endpoint
 * drops a ticket once it goes ready, so `OrderStatus` drives the Kanban column). */
export interface OrderView {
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
  /** Who ordered, when the table asks guests for their name; null otherwise. */
  guestName: string | null
  lines: OrderLineView[]
  placedAt: string
  startedAt: string | null
  readyAt: string | null
  servedAt: string | null
  voidedAt: string | null
}

/* ── Tickets (GET /staff/branches/:id/tickets) ───────────────────────────────────────────────── */

export interface TicketLineView {
  orderLineId: string
  itemName: string
  variationLabel: string | null
  sideLabels: string[]
  qty: number
  note: string | null
  done: boolean
  /** ISO timestamp the line was marked done, or null — per-dish elapsed drives off this, not a clock. */
  doneAt: string | null
}

/** The kitchen ticket behind an order. new → preparing → ready is monotone. */
export interface TicketView {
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
  /** The station this ticket is routed to, or null if unrouted. */
  stationId: string | null
}

/* ── Stations (GET/POST /staff/branches/:id/stations) ────────────────────────────────────────── */

export interface StationView {
  id: string
  branchId: string
  name: string
  sortOrder: number
}

/* ── Tables (GET /staff/branches/:id/tables) ─────────────────────────────────────────────────── */

export interface StaffTableView {
  id: string
  label: string
}

/* ── Kitchen menu (GET /kitchen/items) ───────────────────────────────────────────────────────── */

export type DishStatus = 'available' | 'sold_out' | 'unavailable'

export interface KitchenOptionView {
  id: string
  label: string
  state: DishStatus
  until: string | null
}

export interface KitchenItemView {
  itemId: string
  name: string
  groupId: string
  groupName: string
  state: DishStatus
  until: string | null
  variations: KitchenOptionView[]
  sides: KitchenOptionView[]
}

/** POST /kitchen/availability body. */
export interface AvailabilityInput {
  targetKind: 'item' | 'variation' | 'side'
  targetId: string
  state: DishStatus
  until: string | null
  branchId: string | null
}
