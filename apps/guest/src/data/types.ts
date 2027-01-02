import type { Money } from '@servd/core'

/* Guest (customer) data shapes — the slices the storefront reads. Field names mirror the backend
 * wire (GuestMenuView / OrderView / CallGuestView / OrderTrackView, see the old frontend reference). */

export interface GuestBusiness {
  id: string
  name: string
  /** Optional brand logo; the storefront header shows it, else the name initials. */
  logoUrl?: string | null
  /** Branch area, e.g. "Bodija, Ibadan" — the header's location line. */
  location?: string
  /** Branch street address — the welcome card's "Your current location". */
  address?: string
}

/** The table this guest scanned (the header's "Table 2" chip). */
export interface GuestTable {
  label: string
  /** Ordering is switched off for this table: show a notice up front (server flag). */
  paused?: boolean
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

/** One menu the guest can see right now (live, on this table, inside its schedule). */
export interface GuestMenuEntry {
  menuGroup: GuestGroup
  /** Raw schedule JSON (`[]` = always) — label it with `scheduleLabel` from @servd/core. */
  schedule: string
  categories: GuestCategory[]
}

export interface GuestMenuView {
  business: GuestBusiness
  /** Legacy single-menu fields: mirror `menus[0]`. Newer servers also send `menus`. */
  menuGroup: GuestGroup
  categories: GuestCategory[]
  /** Every menu visible at this table right now, in display order. Absent on older servers/demo data. */
  menus?: GuestMenuEntry[]
  currency: string
  /** Absent on previews and demo data. */
  table?: GuestTable
  /** The table asks the guest for their name before ordering (owner setting). Absent = no. */
  requireGuestName?: boolean
}

/* ── Owner preview (read-only) ── */

/** Schedule-aware state of one previewed menu (applied in the restaurant's local time). */
export type PreviewMenuStatus = 'live' | 'off_schedule' | 'draft'

export interface PreviewMenuView {
  menuGroup: GuestGroup
  status: PreviewMenuStatus
  /** Raw schedule JSON (label it with `scheduleLabel` from @servd/core). */
  schedule: string
  categories: GuestCategory[]
}

export interface MenuPreviewView {
  preview: true
  business: GuestBusiness
  currency: string
  /** One-menu link ⇒ no switcher; all-menus link ⇒ switch between `menus`. */
  single: boolean
  menus: PreviewMenuView[]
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
  /** Who ordered, when the table asks guests for their name; null otherwise. */
  guestName: string | null
  lines: OrderLineView[]
  placedAt: string
  startedAt: string | null
  readyAt: string | null
  servedAt: string | null
  voidedAt: string | null
}

/** `POST /orders/:token/quote` — what placing the basket right now would charge (nothing is placed). */
export interface QuoteView {
  subtotal: Money
  taxTotal: Money
  total: Money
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
  /** unpaid | paid — drives "Pay now" vs "Paid" on a tracked order. */
  paymentState?: string
  /** When the kitchen started it (null while still incoming) — the "time spent" timer's origin. */
  startedAt?: string | null
}

/* ── Waiter call ── */

export interface CallGuestView {
  id: string
  status: string // open | accepted | done | cancelled
  estimateSeconds: number
  takingLonger: boolean
  createdAt: string
  /** Display data for the status card (all optional: older servers / mock may omit them). */
  reasonLabel?: string | null
  tableLabel?: string
  waiterName?: string
  acceptedAt?: string | null
  doneAt?: string | null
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
