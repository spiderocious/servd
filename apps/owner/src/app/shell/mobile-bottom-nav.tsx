import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import { useHeld } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'
import { BottomNav } from '@servd/ui'
import type { BottomNavItem } from '@servd/ui'
import { Home, ClipboardList, Utensils, QrCode, MoreVertical } from '@icons'
import { useOrdersCount } from './api/use-orders-count'

/** Owner nav sections reachable from the bottom bar's "More" tab (so they count as "More" active). */
const MORE_PREFIXES = [
  ROUTES.OWNER.MORE.absPath,
  ROUTES.OWNER.PAYOUTS.absPath,
  ROUTES.OWNER.REPORTS.absPath,
  ROUTES.OWNER.SETTINGS.absPath,
]

function activeKey(pathname: string): string {
  const under = (p: string) => pathname === p || pathname.startsWith(`${p}/`)
  if (under(ROUTES.OWNER.ORDERS.absPath)) return 'orders'
  if (under(ROUTES.OWNER.MENU.absPath)) return 'menus'
  if (under(ROUTES.OWNER.TABLES.absPath)) return 'tables'
  if (MORE_PREFIXES.some(under)) return 'more'
  // Dashboard (and anything else) is Home.
  return 'home'
}

/**
 * The owner **phone bottom tab bar** — Figma `Servd / Tab bar` (2042:7075): Home · Orders · Menus ·
 * Tables · More, sticking to the bottom under 768px (AppShell places it via `mobileBottomNav`). The
 * Orders tab carries the live incoming-orders badge (same source as the sidebar's Orders item). "More"
 * routes to the `/owner/more` overflow screen (Categories · Finance · Reports · Settings · Help), and
 * stays active while the user is anywhere under those sections. App-local (owner-only): composes the
 * shared `BottomNav` with the owner's own routes + badge, zero Tailwind.
 */
export function MobileBottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const orders = useOrdersCount(user?.homeBranchId)
  const active = activeKey(pathname)
  const held = useHeld()

  // Each tab is an <a href> (real link semantics) whose click is intercepted for SPA navigation —
  // the same pattern the sidebar's NavItem uses, so no full-page reload.
  const link = (path: string) => (e: { preventDefault: () => void }) => {
    e.preventDefault()
    navigate(path)
  }

  const all: Array<BottomNavItem & { perm: PermKey }> = [
    {
      key: 'home',
      perm: 'dashboard.view',
      label: 'Home',
      icon: <Home size={24} />,
      href: ROUTES.OWNER.DASHBOARD.absPath,
      onClick: link(ROUTES.OWNER.DASHBOARD.absPath),
      active: active === 'home',
    },
    {
      key: 'orders',
      perm: 'nav.owner.orders',
      label: 'Orders',
      icon: <ClipboardList size={24} />,
      href: ROUTES.OWNER.ORDERS.absPath,
      onClick: link(ROUTES.OWNER.ORDERS.absPath),
      active: active === 'orders',
      badge: orders,
    },
    {
      key: 'menus',
      perm: 'nav.owner.menus',
      label: 'Menus',
      icon: <Utensils size={24} />,
      href: ROUTES.OWNER.MENU.absPath,
      onClick: link(ROUTES.OWNER.MENU.absPath),
      active: active === 'menus',
    },
    {
      key: 'tables',
      perm: 'nav.owner.tables',
      label: 'Tables',
      icon: <QrCode size={24} />,
      href: ROUTES.OWNER.TABLES.absPath,
      onClick: link(ROUTES.OWNER.TABLES.absPath),
      active: active === 'tables',
    },
    {
      key: 'more',
      perm: 'nav.owner.more',
      label: 'More',
      icon: <MoreVertical size={24} />,
      href: ROUTES.OWNER.MORE.absPath,
      onClick: link(ROUTES.OWNER.MORE.absPath),
      active: active === 'more',
    },
  ]

  // Cosmos: only the tabs this person may open (the permission is dropped before it reaches the shared bar).
  const items: BottomNavItem[] = all.filter((t) => held.has(t.perm)).map(({ perm: _perm, ...t }) => t)
  return <BottomNav items={items} label="Primary" />
}
