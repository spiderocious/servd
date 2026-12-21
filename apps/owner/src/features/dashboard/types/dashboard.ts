import type { Money } from '@servd/core'

/** Report view types the dashboard reads. Ported from the old
 * `frontend/src/features/owner/types/reports.ts` (subset). Report domain types live with the first
 * screen that uses them (dashboard); the reports screens import from here. The business/branch views
 * are already owned by the shell (`app/shell/types/shell.ts`) — import those, don't redefine. */

export type ReportRange = 'today' | '7d' | '30d' | '90d' | 'mtd'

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

/** One day of the sales chart — day-level only (the backend has no finer breakdown). */
export interface SalesPoint {
  day: string
  orders: number
  gross: Money
}

/** Signed % change vs the previous period, or null when the base was zero. */
export interface SummaryDelta {
  orders: number | null
  paidGross: number | null
  gross: number | null
}

/** The summary plus its previous-period comparison (GET /owner/reports/summary/compare). */
export interface SummaryComparison {
  current: SummaryView
  previous: SummaryView
  deltas: SummaryDelta
}

/** One menu item's sales over the window (GET /owner/reports/sales/items). */
export interface ItemSales {
  itemId: string
  name: string
  categoryId: string | null
  categoryName: string | null
  qty: number
  orders: number
  gross: Money
  refund: Money
  refundedQty: number
  net: Money
}

/** Per-item sales with best/lowest convenience pointers (null when there are no sales in the
 * window). The dashboard "best/lowest selling item" tiles bind to `top`/`lowest` directly. */
export interface ItemSalesView {
  items: ItemSales[]
  top: ItemSales | null
  lowest: ItemSales | null
  from: string
  to: string
}

/** Average kitchen prep time over the window (GET /owner/reports/prep-time). `readyTickets` is how
 * many completed tickets fed the average — 0 means no data yet, so the UI shows an honest "—". */
export interface PrepTimeView {
  readyTickets: number
  avgPrepSeconds: number
  from: string
  to: string
}

/** One setup-checklist item (GET /owner/onboarding). `done` is derived server-side (logo → the
 * business `logo_url` is set; menu/tables/staff → the rows exist), never a stored guess, so the card
 * always reflects reality. `id` is one of "logo" | "menu" | "tables" | "staff". */
export interface OnboardingStep {
  id: string
  done: boolean
}

/** The dashboard setup card's whole state (GET /owner/onboarding): the steps + derived progress +
 * whether the owner has dismissed the card. The backend owns which steps count and their done-ness,
 * so the FE renders labels/icons/CTAs by `id` and never synthesizes progress from row counts. */
export interface OnboardingView {
  steps: OnboardingStep[]
  completedCount: number
  total: number
  dismissed: boolean
}
