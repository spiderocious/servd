import type { Money } from '@servd/core'

/** Real order lifecycle: incoming → preparing (kitchen starts its ticket) → ready (ticket goes ready)
 * → served. `voided` is terminal from any non-terminal state. There is no direct "set ready" owner
 * action — ready only ever follows the kitchen ticket going ready. */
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

/** The full staff-facing order (GET /staff/branches/:id/orders). */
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

export interface TicketLineView {
  orderLineId: string
  itemName: string
  variationLabel: string | null
  sideLabels: string[]
  qty: number
  note: string | null
  done: boolean
}

/** The kitchen ticket behind an order (GET /staff/branches/:id/tickets). "The" ticket for an order
 * is the first returned for it. new → preparing → ready is monotone. */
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
}

/** The four non-terminal board stages (voided orders leave the board). */
export type OrderTab = Exclude<OrderStatus, 'voided'>
