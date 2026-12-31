import { useLocation, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { ROUTES } from '@servd/core'
import { Avatar, NavItem, Row, Spacer, Stack, Text, useAppShellNav } from '@servd/ui'
import { LayoutDashboard, Wallet, Settings } from '@icons'
import { usePartnerAuth } from '../partner-auth'

interface NavEntry {
  label: string
  icon: ReactNode
  path: string
  /** Exact-match active (default is prefix match on the path). */
  end?: boolean
}

const NAV: NavEntry[] = [
  { label: 'Referrals', icon: <LayoutDashboard size={16} />, path: ROUTES.PARTNER.REFERRALS.absPath, end: true },
  { label: 'Payouts', icon: <Wallet size={16} />, path: ROUTES.PARTNER.PAYOUTS.absPath },
  { label: 'Settings', icon: <Settings size={16} />, path: ROUTES.PARTNER.SETTINGS.absPath },
]

function isActive(pathname: string, entry: NavEntry): boolean {
  return entry.end ? pathname === entry.path : pathname.startsWith(entry.path)
}

/**
 * The partner sidebar nav: the partner's name + avatar at the top (the "Hello Ibadan" header in the
 * design), then the three sections — Referrals (the dashboard), Payouts, Settings. No perms: a
 * partner is a single principal. Supplied into `AppShell`'s `primaryNav` slot. Mirrors the admin
 * shell nav.
 */
export function ShellNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { partner } = usePartnerAuth()
  // AppShell renders this nav as a collapsed icon rail at tablet (`md`) — icons only, no name.
  const { collapsed } = useAppShellNav()

  function go(path: string) {
    navigate(path)
    onNavigate?.()
  }

  return (
    <>
      <Row gap={3} align="center" justify={collapsed ? 'center' : 'start'} className="px-[8px] py-[4px]">
        <Avatar name={partner?.name ?? 'Partner'} size="sm" tone="brand" />
        {!collapsed && (
          <Stack>
            <Text as="span" size="sm" weight="semibold" truncate>
              {partner?.name ?? 'Partner'}
            </Text>
            <Text as="span" size="xs" tone="text-muted">
              Referral partner
            </Text>
          </Stack>
        )}
      </Row>
      <div className="h-[12px] shrink-0" />
      <nav aria-label="Main" className="flex flex-col gap-[2px]">
        {NAV.map((entry) => (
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
