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
