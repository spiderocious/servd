import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Tabs } from '@servd/ui'

const LINKS = [
  { id: ROUTES.OWNER.PAYOUTS.absPath, label: 'Sales', end: true },
  { id: ROUTES.OWNER.PAYOUT_REQUESTS.absPath, label: 'Payout requests' },
  { id: ROUTES.OWNER.PAYOUT_ACCOUNTS.absPath, label: 'Payout accounts' },
] as const

/** The finance section switcher (Sales / Payout requests / Payout accounts). Ports `FinanceTabBar`
 * (owner-finance-screen.tsx) — one route-driven tab bar across the three finance screens. */
export function FinanceTabs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const active =
    [...LINKS].reverse().find((l) => pathname.startsWith(l.id))?.id ?? ROUTES.OWNER.PAYOUTS.absPath

  return (
    <Tabs
      label="Finance"
      tabs={LINKS.map((l) => ({ id: l.id, label: l.label }))}
      value={active}
      onChange={(id) => navigate(id)}
    />
  )
}
