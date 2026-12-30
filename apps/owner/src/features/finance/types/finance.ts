import type { Money } from '@servd/core'

export type OrderStatus = 'incoming' | 'preparing' | 'ready' | 'served' | 'voided'
export type PaymentState = 'unpaid' | 'paid' | 'refunded' | 'partial'

/** FLAG-17: one row of the owner's cross-branch sales archive (`GET /owner/orders`) — header +
 * total only. Drill into a row via `GET /staff/orders/:id` for line detail. */
export interface ArchiveOrderView {
  id: string
  ref: string
  branchId: string
  tableId: string | null
  status: OrderStatus
  paymentState: PaymentState
  total: Money
  placedAt: string
  /** C-03 columns: total quantity, settling method (card|transfer|ussd|cash; '' = unpaid), menu subtotal, VAT. */
  items: number
  paymentMethod: string
  gross: Money
  vat: Money
}

export interface ArchiveView {
  orders: ArchiveOrderView[]
  /** Opaque token for the next page's `?cursor=`; empty string = last page. */
  nextCursor: string
  /** Rows matching the filters — present with numbered paging (`?page=`). */
  total?: number
}

/** `GET /owner/orders/counts` — tab totals under the active filters (the state filter itself excluded). */
export interface ArchiveCounts {
  all: number
  paid: number
  refunded: number
  partial: number
  unpaid: number
  cancelled: number
}

export interface TaxLine {
  name: string
  rate: number
  amountMinor: number
}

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

/** The full order behind an archive row (`GET /staff/orders/:id`). */
export interface OrderView {
  id: string
  ref: string
  branchId: string
  tableId: string | null
  status: OrderStatus
  paymentState: PaymentState
  paymentMode: string
  subtotal: Money
  discount: Money
  serviceCharge: Money
  taxTotal: Money
  total: Money
  taxLines: TaxLine[]
  note: string | null
  lines: OrderLineView[]
  placedAt: string
}

export type PaymentMethod = 'card' | 'transfer' | 'ussd' | 'cash'
export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded' | 'partial'

export interface PaymentView {
  id: string
  ref: string
  orderId: string | null
  provider: string
  providerRef: string | null
  method: PaymentMethod
  amount: Money
  fee: Money
  status: PaymentStatus
  createdAt: string
  paidAt: string | null
}

export interface PaymentSlice {
  method: string
  payments: number
  amount: Money
  fee: Money
}

export interface SummaryView {
  orders: number
  paidOrders: number
  voidedOrders: number
  gross: Money
  tax: Money
  serviceCharge: Money
  discount: Money
  paidGross: Money
  from: string
  to: string
}

/** Signed % change vs the previous period, or null when the base was zero. */
export interface SummaryDelta {
  orders: number | null
  paidGross: number | null
  gross: number | null
}

/** The summary plus its previous-period deltas (GET /owner/reports/summary/compare). */
export interface SummaryComparison {
  current: SummaryView
  previous: SummaryView
  deltas: SummaryDelta
}
