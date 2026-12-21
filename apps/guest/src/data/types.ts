import type { Money } from '@servd/core'

/* Guest (customer) data shapes — the slices the storefront reads. Field names mirror the backend
 * wire (GuestMenuView / OrderView / CallGuestView / OrderTrackView, see the old frontend reference). */

export interface GuestBusiness {
  id: string
  name: string
  /** Optional brand logo; the storefront header shows it, else the name initials. */
  logoUrl?: string
}

export interface GuestGroup {
  id: string
  name: string
  color: string | null
}

export interface GuestVariation {
  id: string
  label: string
  price: Money | null // null = not offered in this variation
  soldOut: boolean
}

export interface GuestSide {
  id: string
  label: string
  price: Money
  soldOut: boolean
}

export interface GuestItem {
  id: string
  name: string
  tag: string | null
  description: string | null
  photoUrl: string | null
  prepMinutes: number | null
  popular: boolean
  soldOut: boolean
  basePrice: Money | null // null when the item uses variations
  fromPrice: Money | null // "from {min}" when variations exist
  // The backend's Go []T marshals null (not []) when an item has none — never index these
  // directly; always go through variationsFor()/sidesFor().
  variations: GuestVariation[] | null
  sides: GuestSide[] | null
}

export interface GuestCategory {
  id: string
  name: string
  items: GuestItem[]
}

export interface GuestMenuView {
  business: GuestBusiness
  menuGroup: GuestGroup
  categories: GuestCategory[]
  currency: string
}

/* ── Place order / track ── */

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
  status: string // incoming | preparing | ready | served | voided
  paymentState: string // unpaid | paid
  paymentMode: string
  subtotal: Money
  discount: Money
  serviceCharge: Money
  taxTotal: Money
  total: Money
  prepTargetMinutes: number
  note: string | null
  lines: OrderLineView[]
  placedAt: string
  startedAt: string | null
  readyAt: string | null
  servedAt: string | null
  voidedAt: string | null
}

export interface OrderTrackView {
  ref: string
  status: string
  subtotal: Money
  taxTotal: Money
  total: Money
  prepTargetMinutes: number
  lines: OrderLineView[]
  placedAt: string
  readyAt: string | null
}

/* ── Waiter call ── */

export interface CallGuestView {
  id: string
  status: string // open | accepted | done | cancelled
  estimateSeconds: number
  takingLonger: boolean
  createdAt: string
}

export interface CallReasonView {
  id: string
  label: string
  sortOrder: number
  isSystem: boolean
}

/* ── Payment (guest-initiated charge) ── */

export interface PaymentView {
  id: string
  ref: string
  orderId: string
  provider: string
  method: 'card' | 'transfer'
  status: 'pending' | 'successful' | 'failed'
  amount: Money
  fee: Money
  hostedUrl: string | null
  createdAt: string
  paidAt: string | null
}
