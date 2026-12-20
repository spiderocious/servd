import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { AppShell, Responsive, Row, Stack, Tabs, Text, ServdMark } from '@servd/ui'
import type { TabItem } from '@servd/ui'
import { Sun, Moon } from '@icons'
import { useTheme } from '../theme/theme-provider'

/** A 36px square icon button — same construction as owner/admin's top-bar theme toggle. */
const ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-[8px] text-text-muted transition-colors hover:bg-page'

export type KitchenTab = 'orders' | 'menu' | 'dashboard'

export interface KitchenHeaderStats {
  avgPrepToday: string
  servedToday: number
  rightNowLate: number
}

interface KitchenShellProps {
  active: KitchenTab
  restaurantName: string
  branchName: string
  headerStats?: KitchenHeaderStats
  children: ReactNode
}

const TABS: TabItem[] = [
  { id: 'orders', label: 'Orders' },
  { id: 'menu', label: 'Menu' },
  { id: 'dashboard', label: 'Dashboard' },
]

const TAB_ROUTES: Record<KitchenTab, string> = {
  orders: ROUTES.KITCHEN.DISPLAY.absPath,
  menu: ROUTES.KITCHEN.MENU.absPath,
  dashboard: ROUTES.KITCHEN.DASHBOARD.absPath,
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(id)
  }, [])
  return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

/** The theme toggle, identical look/behavior to owner/admin's `ShellTopBarActions`. */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggleTheme}
      className={ICON_BTN}
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

/** One glanceable header figure (value + caption), right-aligned. */
function Stat({ value, caption, danger }: { value: ReactNode; caption: string; danger?: boolean }) {
  return (
    <Stack gap={1} align="end">
      <Text size="base" weight="semibold" tone={danger ? 'text-danger' : 'text'}>
        {value}
      </Text>
      <Text size="xs" tone="text-muted">
        {caption}
      </Text>
    </Stack>
  )
}

/**
 * The kitchen shell: `AppShell` in `tabs` mode. The brand block (Kitchen · restaurant · branch) is the
 * header; the Orders/Menu/Dashboard switch is the primary nav; the glanceable stats + live clock are
 * `headerExtra`. Ported from the old `frontend/src/features/kitchen/layout/kitchen-shell.tsx` — the
 * AppShell primitive now owns the responsive switch, so this is pure composition (zero raw Tailwind).
 */
export function KitchenShell({
  active,
  restaurantName,
  branchName,
  headerStats,
  children,
}: Readonly<KitchenShellProps>) {
  const navigate = useNavigate()
  const clock = useClock()

  function goTo(tab: string) {
    if (tab !== active) navigate(TAB_ROUTES[tab as KitchenTab])
  }

  const subtitle = [restaurantName, branchName].filter(Boolean).join(' · ')

  return (
    <AppShell
      nav={{ kind: 'tabs' }}
      header={
        <Row gap={3} align="center">
          <ServdMark variant="tile" size={28} title="Servd Kitchen" />
          {/* Full brand on tablet/desktop; just the mark + title on a phone so the tabs fit. */}
          <Responsive
            desktop={
              <Stack gap={1}>
                <Text size="sm" weight="semibold">
                  Kitchen
                </Text>
                {subtitle && (
                  <Text size="xs" tone="text-muted" truncate>
                    {subtitle}
                  </Text>
                )}
              </Stack>
            }
            mobile={
              <Text size="sm" weight="semibold">
                Kitchen
              </Text>
            }
          />
        </Row>
      }
      primaryNav={<Tabs tabs={TABS} value={active} onChange={goTo} label="Kitchen views" />}
      headerExtra={
        <Responsive
          // On a kiosk/tablet the glanceable stats sit in the header; on a phone they'd collide with
          // the brand + tabs, so only the clock shows there (matches the mobile frame 2115:683/911).
          desktop={
            <Row gap={6} align="center">
              {headerStats && (
                <>
                  <Stat value={headerStats.avgPrepToday} caption="avg prep today" />
                  <Stat value={headerStats.servedToday} caption="served today" />
                  <Stat
                    value={`${headerStats.rightNowLate} late`}
                    caption="right now"
                    danger={headerStats.rightNowLate > 0}
                  />
                </>
              )}
              <Text size="sm" tone="text-muted">
                {clock}
              </Text>
              <ThemeToggle />
            </Row>
          }
          // On a phone the header row is tight; the tabs take priority over stats/clock, but the
          // theme toggle still needs to be reachable — keep just that.
          mobile={<ThemeToggle />}
        />
      }
      content={children}
    />
  )
}
