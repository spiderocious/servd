import { openContactSupport } from '../contact-support'
import { useSupportUnread } from '../support/use-support'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn, ROUTES } from '@servd/core'
import { useHeld } from '@servd/cosmos'
import type { PermKey } from '@servd/cosmos'
import { useAuth } from '@servd/api'
import { NavItem, Spacer, useAppShellNav } from '@servd/ui'
import {
  Home,
  ClipboardList,
  Utensils,
  QrCode,
  Users,
  Wallet,
  BarChart2,
  Settings,
  HelpCircle,
  ChevronDown,
} from '@icons'
import { RestaurantSwitcher } from './restaurant-switcher'
import { useOrdersCount } from './api/use-orders-count'

interface NavEntry {
  label: string
  icon: ReactNode
  path: string
  /** The permission that shows this item; without it the item is not rendered (Cosmos). */
  perm: PermKey
  /** Exact-match active (default is prefix match on the path). */
  end?: boolean
  /** Expandable children shown indented under this item (Reports). */
  children?: ReadonlyArray<{ label: string; path: string; perm: PermKey }>
}

const NAV: NavEntry[] = [
  { label: 'Home', perm: 'dashboard.view', icon: <Home size={16} />, path: ROUTES.OWNER.DASHBOARD.absPath },
  { label: 'Orders', perm: 'nav.owner.orders', icon: <ClipboardList size={16} />, path: ROUTES.OWNER.ORDERS.absPath },
  { label: 'Menus', perm: 'nav.owner.menus', icon: <Utensils size={16} />, path: ROUTES.OWNER.MENU.absPath, end: true },
  { label: 'Tables & QR', perm: 'nav.owner.tables', icon: <QrCode size={16} />, path: ROUTES.OWNER.TABLES.absPath },
  { label: 'Customers', perm: 'nav.owner.customers', icon: <Users size={16} />, path: ROUTES.OWNER.CUSTOMERS.absPath },
  { label: 'Finance', perm: 'nav.owner.finance', icon: <Wallet size={16} />, path: ROUTES.OWNER.PAYOUTS.absPath },
  {
    label: 'Reports',
    perm: 'nav.owner.reports',
    icon: <BarChart2 size={16} />,
    path: ROUTES.OWNER.REPORTS.absPath,
    children: [
      { label: 'Report summary', perm: 'report.summary.view', path: ROUTES.OWNER.REPORTS.absPath },
      { label: 'Sales report', perm: 'report.sales.view', path: ROUTES.OWNER.REPORTS_SALES.absPath },
      { label: 'Sales by order', perm: 'report.orders.view', path: ROUTES.OWNER.REPORTS_ORDERS.absPath },
      { label: 'Sales by payment method', perm: 'report.payments.view', path: ROUTES.OWNER.REPORTS_PAYMENTS.absPath },
      { label: 'Waiter calls', perm: 'report.waiter-calls.view', path: ROUTES.OWNER.REPORTS_WAITER_CALLS.absPath },
    ],
  },
  { label: 'Settings', perm: 'nav.owner.settings', icon: <Settings size={16} />, path: ROUTES.OWNER.SETTINGS.absPath },
]

function isActive(pathname: string, entry: NavEntry): boolean {
  return entry.end ? pathname === entry.path : pathname.startsWith(entry.path)
}

/** The indented children revealed under an expandable nav item (Reports). Matches the old
 * `ReportsSubnav` (Figma 4001:27934): a left-hairline rail with 14px rows, active row is the neutral
 * nav-active pill with semibold text. */
function NavSubnav({
  items,
  pathname,
  onNavigate,
}: {
  items: ReadonlyArray<{ label: string; path: string }>
  pathname: string
  onNavigate: (path: string) => void
}) {
  return (
    <div className="flex flex-col pb-[4px] pl-[21px]">
      <div className="flex flex-col gap-[2px] border-l border-border pl-[10px]">
        {items.map((item) => {
          const active = pathname === item.path
          return (
            <a
              key={`${item.label}-${item.path}`}
              href={item.path}
              aria-current={active ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.path)
              }}
              className={cn(
                'rounded-[6px] py-[7px] pl-[10px] pr-[8px] text-[14px] leading-[20px] tracking-[-0.004em] whitespace-nowrap transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
                active
                  ? 'bg-nav-item-active font-semibold text-text'
                  : 'font-medium text-text-muted hover:bg-action-ghost-hover hover:text-text',
              )}
            >
              {item.label}
            </a>
          )
        })}
      </div>
    </div>
  )
}

/**
 * The owner sidebar nav content: the restaurant switcher, the primary nav items (Orders carries a live
 * incoming-count badge; Reports is a click-to-expand dropdown — a rotating chevron, an indented sub-nav
 * of its 5 report views), and a Help item pushed to the bottom with a growing `Spacer`. Supplied into
 * `AppShell`'s `primaryNav` slot. Ported from the old `owner-shell.tsx` + `owner-nav.tsx`, styled to
 * Figma `Servd / Side nav` (168:7069).
 */
export function ShellNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const ordersCount = useOrdersCount(user?.homeBranchId)
  const supportUnread = useSupportUnread()
  // AppShell renders this nav as a collapsed icon rail at tablet (`md`). When collapsed we drop the
  // labels (NavItem handles that), the Reports sub-nav, the restaurant switcher's text and the badges
  // (an icon rail shows no count pills) — icons only, so the rail stays 64px and uncluttered.
  const { collapsed } = useAppShellNav()
  const held = useHeld()
  // Cosmos: an item shows only if the person holds its permission; Reports shows only the views they hold.
  const entries = NAV.map((e) => ({ ...e, children: e.children?.filter((c) => held.has(c.perm)) })).filter(
    (e) => held.has(e.perm) && (!e.children || e.children.length > 0),
  )

  // Reports is a click-to-expand dropdown (note-2 #31): its chevron rotates, and the sub-nav opens/
  // closes on click rather than only when a reports route is active. It starts open when you're
  // already somewhere under /reports so the current view is visible.
  const onReports = pathname.startsWith(ROUTES.OWNER.REPORTS.absPath)
  const [reportsOpen, setReportsOpen] = useState(onReports)

  function go(path: string) {
    navigate(path)
    onNavigate?.()
  }

  return (
    <>
      <RestaurantSwitcher collapsed={collapsed} />
      <div className="h-[12px] shrink-0" />
      <nav aria-label="Main" className="flex flex-col gap-[2px]">
        {entries.map((entry) => {
          const expandable = !!entry.children
          // An expandable parent (Reports) is NOT highlighted while its sub-nav is open and one of its
          // children is the active route — the child carries the highlight, the parent just shows the
          // rotated chevron (A-06). Collapsed rail has no sub-nav, so there the parent stays active.
          const active = isActive(pathname, entry) && !(expandable && reportsOpen && !collapsed)
          // Reports is an expand/collapse dropdown; other items are plain links. Its trailing affordance
          // is a chevron that rotates when open (note-2 #31) — never a count/badge. The "New" badge is
          // gone. Collapsed rail: icons only, no affordances or sub-nav.
          const badge =
            collapsed
              ? undefined
              : expandable
                ? (
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        'shrink-0 text-text-muted transition-transform',
                        reportsOpen && 'rotate-180',
                      )}
                    />
                  )
                : entry.label === 'Orders' && ordersCount > 0
                  ? ordersCount
                  : undefined
          const showSubnav = expandable && reportsOpen && !collapsed
          return (
            <div key={entry.path} className="flex flex-col">
              <NavItem
                as="a"
                href={entry.path}
                icon={entry.icon}
                label={entry.label}
                collapsed={collapsed}
                state={active ? 'active' : 'default'}
                badge={badge}
                aria-expanded={expandable ? reportsOpen : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  // An expandable parent (Reports) toggles its dropdown on click; it doesn't navigate
                  // on its own — the sub-items do. In the collapsed rail (no sub-nav) it navigates so
                  // the item still works as a link.
                  if (expandable && !collapsed) setReportsOpen((v) => !v)
                  else go(entry.path)
                }}
              />
              {showSubnav && entry.children ? (
                <NavSubnav items={entry.children} pathname={pathname} onNavigate={go} />
              ) : null}
            </div>
          )
        })}
      </nav>
      <Spacer grow />
      <NavItem
        as="a"
        href="https://help.servd.app"
        icon={<HelpCircle size={16} />}
        label="Help & support"
        badge={supportUnread}
        collapsed={collapsed}
        onClick={(e) => {
          e.preventDefault()
          openContactSupport()
        }}
      />
    </>
  )
}
