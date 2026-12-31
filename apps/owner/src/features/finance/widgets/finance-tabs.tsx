import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useHeld } from '@servd/cosmos'
import { Tabs } from '@servd/ui'

const LINKS = [
  { id: ROUTES.OWNER.PAYOUTS.absPath, label: 'Overview', end: true, perm: 'finance.tab.overview' },
  { id: ROUTES.OWNER.PAYOUT_REQUESTS.absPath, label: 'Payouts', perm: 'finance.tab.payouts' },
  { id: ROUTES.OWNER.PAYOUT_ACCOUNTS.absPath, label: 'Payout accounts', perm: 'finance.tab.accounts' },
] as const

/** The finance section switcher (Overview / Payouts / Payout accounts). Ports `FinanceTabBar`
 * (owner-finance-screen.tsx) — one route-driven tab bar across the three finance screens. */
export function FinanceTabs() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const held = useHeld()
  const links = LINKS.filter((l) => held.has(l.perm))

  const active =
    [...links].reverse().find((l) => pathname.startsWith(l.id))?.id ?? ROUTES.OWNER.PAYOUTS.absPath

  return (
    <Tabs
      label="Finance"
      tabs={links.map((l) => ({ id: l.id, label: l.label }))}
      value={active}
      onChange={(id) => navigate(id)}
    />
  )
}
