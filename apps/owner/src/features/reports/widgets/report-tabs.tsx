import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Tabs } from '@servd/ui'

interface ReportLink {
  id: string
  label: string
  /** When true the active match must be exact, so "/reports" doesn't light up for "/reports/sales". */
  end?: boolean
}

/** The reports sub-routes, in nav order. */
const LINKS: ReportLink[] = [
  { id: ROUTES.OWNER.REPORTS.absPath, label: 'Summary', end: true },
  { id: ROUTES.OWNER.REPORTS_SALES.absPath, label: 'Sales report' },
  { id: ROUTES.OWNER.REPORTS_ORDERS.absPath, label: 'By order' },
  { id: ROUTES.OWNER.REPORTS_PAYMENTS.absPath, label: 'By payment method' },
  { id: ROUTES.OWNER.REPORTS_WAITER_CALLS.absPath, label: 'Waiter calls' },
]

/**
 * The reports section switcher. Ports `ReportChips` / `ReportsSubnav` (owner-nav.tsx) — one
 * route-driven tab bar across the five report screens.
 */
export function ReportTabs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const active =
    LINKS.find((l) => (l.end ? pathname === l.id : pathname.startsWith(l.id)))?.id ??
    ROUTES.OWNER.REPORTS.absPath

  return (
    <Tabs
      label="Reports"
      tabs={LINKS.map((l) => ({ id: l.id, label: l.label }))}
      value={active}
      onChange={(id) => navigate(id)}
    />
  )
}
