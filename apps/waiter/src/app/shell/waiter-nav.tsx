import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { Badge, Box, Row, Stack, Text, WaiterTabBar, useIsMobile } from '@servd/ui'
import type { WaiterTabItem } from '@servd/ui'
import { Bell, Receipt, User, Utensils } from '@icons'

/** One waiter nav destination. */
interface NavDest {
  id: string
  label: string
  path: string
  icon: ReactNode
  badge?: number
}

function destinations(callsWaiting: number): NavDest[] {
  return [
    { id: 'calls', label: 'Calls', path: ROUTES.WAITER.CALLS.absPath, icon: <Bell size={22} />, badge: callsWaiting },
    { id: 'orders', label: 'Orders', path: ROUTES.WAITER.ORDERS.absPath, icon: <Receipt size={22} /> },
    { id: 'tables', label: 'Tables', path: ROUTES.WAITER.TABLES.absPath, icon: <Utensils size={22} /> },
    { id: 'me', label: 'Me', path: ROUTES.WAITER.ME.absPath, icon: <User size={22} /> },
  ]
}

/** Active if the current path is the destination or nested under it (e.g. /waiter/tables/:id). */
function useActiveId(dests: NavDest[]): string {
  const { pathname } = useLocation()
  const hit = dests.find((d) => pathname === d.path || pathname.startsWith(`${d.path}/`))
  return hit?.id ?? dests[0]!.id
}

/**
 * The waiter primary nav. `AppShell` (bottom-bar shape) renders this node in a left rail on tablet+
 * and a fixed bottom bar on phone — but the two want different layouts, so this widget switches on
 * `useIsMobile`: the frozen `WaiterTabBar` (horizontal, icon-over-label, destructive badge) for the
 * phone bar, and a vertical rail of the same destinations for tablet+. Zero raw Tailwind — rail
 * styling is composed from layout primitives + tokens. Ported from the old `waiter-shell.tsx`
 * SideRail + MobileTabBar.
 */
export function WaiterNav({ callsWaiting }: Readonly<{ callsWaiting: number }>) {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const dests = destinations(callsWaiting)
  const activeId = useActiveId(dests)

  function go(id: string) {
    const dest = dests.find((d) => d.id === id)
    if (dest) navigate(dest.path)
  }

  if (isMobile) {
    const tabs: WaiterTabItem[] = dests.map((d) => ({ id: d.id, label: d.label, icon: d.icon, badge: d.badge }))
    return <WaiterTabBar tabs={tabs} activeTab={activeId} onTabChange={go} />
  }

  // Tablet+ vertical rail.
  return (
    <Box py={4} px={2}>
      <Stack gap={2} align="stretch">
        {dests.map((d) => {
        const active = d.id === activeId
        const showBadge = d.badge !== undefined && d.badge > 0
        return (
          <Box
            key={d.id}
            as="button"
            onClick={() => go(d.id)}
            aria-current={active ? 'page' : undefined}
            radius="card"
            px={2}
            py={3}
            bg={active ? 'nav-item-active' : undefined}
          >
            <Stack gap={1} align="center">
              <Row gap={1} align="center">
                <Box as="span" color={active ? 'text' : 'text-muted'}>
                  {d.icon}
                </Box>
                {showBadge ? (
                  <Badge variant="negative" size="sm">
                    {d.badge}
                  </Badge>
                ) : null}
              </Row>
              <Text size="xs" weight={active ? 'semibold' : 'medium'} tone={active ? 'text' : 'text-muted'}>
                {d.label}
              </Text>
            </Stack>
          </Box>
          )
        })}
      </Stack>
    </Box>
  )
}
