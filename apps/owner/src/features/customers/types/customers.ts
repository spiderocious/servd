import type { Money } from '@servd/core'

/** A row in the Customers list — a phone-grouped guest with roll-up stats. */
export interface CustomerRow {
  phone: string
  /** "" when the guest never gave a name (UI renders "—"). */
  name: string
  visits: number
  totalSpent: Money
  status: 'new' | 'returning'
  firstVisit: string
  lastOrder: string
}

/** Paged Customers list payload ("Showing N of total"). */
export interface CustomerList {
  customers: CustomerRow[]
  total: number
  page: number
  pageSize: number
}

/** Detail-page header + the four stat tiles. */
export interface CustomerHeader {
  phone: string
  name: string
  status: 'new' | 'returning'
  firstVisit: string
  /** Table label of the guest's earliest order; "" when that first visit was takeaway. */
  firstVisitTable: string
  visits: number
  /** Distinct dishes (the "Usually orders" tab count). */
  usualCount: number
  /** Orders with a kitchen note (the "Notes" tab count). */
  notesCount: number
  totalSpent: Money
  averageOrder: Money
  lastOrder: string
}

/** A row in the detail "Order history" tab. */
export interface CustomerOrderRow {
  id: string
  ref: string
  placedAt: string
  /** "" = takeaway. */
  tableLabel: string
  items: number
  paymentState: string
  total: Money
}

export interface CustomerOrders {
  orders: CustomerOrderRow[]
  total: number
  page: number
  pageSize: number
}

/** A dish in the "Usually orders" tab. */
export interface UsualItemRow {
  dish: string
  timesOrdered: number
  /** The dish's most-frequent variation/modifier (e.g. "Beef · extra yaji"); "" if none. */
  usualChoice: string
  spent: Money
  lastOrdered: string
  topPick: boolean
}

export interface UsualSummary {
  usualTable: string
  usualTableVisits: number
  takeawayVisits: number
}

export interface CustomerUsual {
  items: UsualItemRow[]
  summary: UsualSummary
}

/** An aggregated "Note for kitchen" the guest left. */
export interface NoteRow {
  ref: string
  placedAt: string
  tableLabel: string
  note: string
}
