import { useLocation, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ROUTES } from '@servd/core'
import { NavItem, Row, ServdMark, Spacer, Stack, Text, useAppShellNav } from '@servd/ui'
import {
  LayoutDashboard,
  Store,
  Banknote,
  FileText,
  Receipt,
  ShieldUser,
  SlidersHorizontal,
  Globe,
  HelpCircle,
} from '@icons'
import { useAdminAuth } from '../admin-auth'
import { ADMIN_PERM } from '../../api/types'

interface NavEntry {
  label: string
  icon: ReactNode
  path: string
  /** The permission required to see + reach this item. */
  perm: string
  /** Exact-match active (default is prefix match on the path). */
  end?: boolean
}

const NAV: NavEntry[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={16} />, path: ROUTES.ADMIN.DASHBOARD.absPath, perm: ADMIN_PERM.DASHBOARDS },
  { label: 'Businesses', icon: <Store size={16} />, path: ROUTES.ADMIN.BUSINESSES.absPath, perm: ADMIN_PERM.BUSINESSES },
  { label: 'Money ops', icon: <Banknote size={16} />, path: ROUTES.ADMIN.MONEY.absPath, perm: ADMIN_PERM.MONEY },
  { label: 'Codes', icon: <FileText size={16} />, path: ROUTES.ADMIN.CODES.absPath, perm: ADMIN_PERM.DASHBOARDS, end: true },
  { label: 'Audit log', icon: <Receipt size={16} />, path: ROUTES.ADMIN.AUDIT.absPath, perm: ADMIN_PERM.DASHBOARDS },
  { label: 'Support inbox', icon: <HelpCircle size={16} />, path: ROUTES.ADMIN.SUPPORT.absPath, perm: ADMIN_PERM.SUPPORT },
  { label: 'Operators', icon: <ShieldUser size={16} />, path: ROUTES.ADMIN.OPERATORS.absPath, perm: ADMIN_PERM.USERS },
  { label: 'Roles', icon: <ShieldUser size={16} />, path: ROUTES.ADMIN.ROLES.absPath, perm: ADMIN_PERM.USERS },
  { label: 'Platform config', icon: <SlidersHorizontal size={16} />, path: ROUTES.ADMIN.SETTINGS_CONFIG.absPath, perm: ADMIN_PERM.CONFIG },
  { label: 'Providers', icon: <Globe size={16} />, path: ROUTES.ADMIN.SETTINGS_PROVIDERS.absPath, perm: ADMIN_PERM.PROVIDERS },
]

function isActive(pathname: string, entry: NavEntry): boolean {
  return entry.end ? pathname === entry.path : pathname.startsWith(entry.path)
}

/**
 * The admin sidebar nav: the Servd platform mark + "Admin console" wordmark at the top, then the
 * permission-gated nav items (an operator only sees what their `perms[]` allow — no restaurant
 * switcher, this console is platform-wide). Supplied into `AppShell`'s `primaryNav` slot.
 */
export function ShellNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { can } = useAdminAuth()
  // AppShell renders this nav as a collapsed icon rail at tablet (`md`) — icons only, no wordmark.
  const { collapsed } = useAppShellNav()

  function go(path: string) {
    navigate(path)
    onNavigate?.()
  }

  const items = NAV.filter((entry) => can(entry.perm))

  return (
    <>
      <Row gap={3} align="center" justify={collapsed ? 'center' : 'start'} className="px-[8px] py-[4px]">
        <ServdMark size={28} />
        {!collapsed && (
          <Stack>
            <Text as="span" size="sm" weight="semibold">
              Servd
            </Text>
            <Text as="span" size="xs" tone="text-muted">
              Admin console
            </Text>
          </Stack>
        )}
      </Row>
      <div className="h-[12px] shrink-0" />
      <nav aria-label="Main" className="flex flex-col gap-[2px]">
        {items.map((entry) => (
          <NavItem
            key={entry.path}
            as="a"
            href={entry.path}
            icon={entry.icon}
            label={entry.label}
            collapsed={collapsed}
            state={isActive(pathname, entry) ? 'active' : 'default'}
            onClick={(e) => {
              e.preventDefault()
              go(entry.path)
            }}
          />
        ))}
      </nav>
      <Spacer grow />
    </>
  )
}
