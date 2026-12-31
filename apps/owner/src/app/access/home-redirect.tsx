import { Navigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useHeld } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'

const R = ROUTES.OWNER

/** Landing order: the first screen the person may open (Home, then Orders, Menus, Tables, ...). */
const LANDING: ReadonlyArray<readonly [PermKey, string]> = [
  ['dashboard.view', R.DASHBOARD.absPath],
  ['nav.owner.orders', R.ORDERS.absPath],
  ['nav.owner.menus', R.MENU.absPath],
  ['nav.owner.tables', R.TABLES.absPath],
  ['nav.owner.customers', R.CUSTOMERS.absPath],
  ['finance.tab.overview', R.PAYOUTS.absPath],
  ['report.summary.view', R.REPORTS.absPath],
  ['nav.owner.settings', R.SETTINGS.absPath],
]

/** Sends "/" and "/owner" to the first screen this person is allowed to open. */
export function HomeRedirect() {
  const held = useHeld()
  const target = LANDING.find(([k]) => held.has(k))?.[1] ?? R.DASHBOARD.absPath
  return <Navigate to={target} replace />
}
