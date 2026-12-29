import type { Money } from '@servd/core'

/* Waiter data shapes. The owner/kitchen apps own their own copies of the shared order/call views
 * (no cross-app imports, rules §2); the waiter app declares the slices it reads. Field names mirror
 * the backend wire (OrderView/CallView/ShiftView/FloorTableView, see the old frontend reference). */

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

export type CallStatus = 'waiting' | 'accepted' | 'done' | 'cancelled'

export interface CallView {
  id: string
  branchId: string
  tableId: string | null
  areaId: string | null
  status: CallStatus
  reasonId: string | null
  reasonLabel: string | null
  note: string | null
  source: 'guest' | 'kitchen' | 'staff'
  estimateSeconds: number
  takingLonger: boolean
  acceptedBy: string | null
  linkedOrderId: string | null
  responseSeconds: number | null
  createdAt: string
  acceptedAt: string | null
  doneAt: string | null
  cancelledAt: string | null
}

/** Mirrors the backend's shift.State constants (shift.types.go). */
export type ShiftStatus = 'scheduled' | 'on' | 'break' | 'off'

export interface ShiftView {
  id: string
  userId: string
  branchId: string
  state: ShiftStatus
  scheduledStart: string | null
  scheduledEnd: string | null
  areasPlanned: string[]
  areasTonight: string[]
  startedAt: string | null
  breakStartedAt: string | null
  /** Planned break length in minutes; null = open-ended ("until I'm back"). */
  breakMinutes: number | null
  coverUserId: string | null
  handoverUserId: string | null
  endsAt: string | null
}

export interface MeShiftView {
  current: ShiftView | null
  next: ShiftView | null
}

export interface RosterEntryView {
  userId: string
  name: string
  state: 'on' | 'break'
  areasTonight: string[]
  startedAt: string | null
}

/** One open table session on the floor (GET /staff/branches/:id/floor). */
export interface FloorTableRow {
  tableId: string
  sessionId: string
  ownerUserId: string | null
  seatedCount: number | null
  openedAt: string
  openOrders: number
}

export interface TableLabel {
  id: string
  label: string
}
