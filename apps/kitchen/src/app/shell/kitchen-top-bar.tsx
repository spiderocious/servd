import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import {
  BrandTile,
  Box,
  Button,
  Menu,
  Row,
  SegmentedControl,
  Stack,
  Text,
  useIsMobile,
} from '@servd/ui'
import type { MenuItem } from '@servd/ui'
import { ChevronDown, Sun, Moon, Settings, HelpCircle, FileText } from '@icons'
import { useTheme } from '../theme/theme-provider'

export type KitchenView = 'orders' | 'menu' | 'dashboard'

export interface KitchenHeaderStats {
  avgPrepToday: string
  servedToday: number
  rightNowLate: number
}

const VIEW_OPTIONS: { value: KitchenView; label: string }[] = [
  { value: 'orders', label: 'Orders' },
  { value: 'menu', label: 'Menu' },
  { value: 'dashboard', label: 'Dashboard' },
]

const VIEW_ROUTES: Record<KitchenView, string> = {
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

/** One glanceable header figure (value + caption), right-aligned. Figma 2107:407. */
function Stat({ value, caption, danger }: { value: React.ReactNode; caption: string; danger?: boolean }) {
  return (
    <Stack gap={1} align="end">
      <Text size="base" weight="semibold" tone={danger ? 'text-danger' : 'text'}>
        {value}
      </Text>
      <Text size="xs" tone="text-muted" align="end">
        {caption}
      </Text>
    </Stack>
  )
}

/**
 * The clock pill (Figma 2108:450): an ink-filled chip with the time in the inverse ink. It uses the
 * `text` ink for the fill and the `page` surface for the label, so it reads as a dark pill in light
 * mode and inverts to a light pill in dark mode — always high-contrast.
 */
function ClockPill() {
  const clock = useClock()
  return (
    <Box
      px={3}
      py={2}
      style={{ backgroundColor: 'var(--color-text)', borderRadius: 10 }}
    >
      <Text as="span" size="sm" weight="semibold" style={{ color: 'var(--color-page-bg)' }}>
        {clock}
      </Text>
    </Box>
  )
}

/** The brand block + account chevron, wrapped as the account menu trigger (Figma 2108:432 + chevron). */
function BrandAccount({
  restaurantName,
  branchName,
  compact,
}: {
  restaurantName: string
  branchName: string
  compact: boolean
}) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  const subtitle = [restaurantName, branchName].filter(Boolean).join(' · ')

  const items: MenuItem[] = [
    {
      label: theme === 'dark' ? 'Light theme' : 'Dark theme',
      icon: theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />,
      onSelect: () => toggleTheme(),
    },
    { label: 'Settings', icon: <Settings size={16} />, onSelect: () => navigate(VIEW_ROUTES.dashboard) },
    { label: 'Support', icon: <HelpCircle size={16} />, onSelect: () => {} },
    { label: 'Terms and Conditions', icon: <FileText size={16} />, onSelect: () => {} },
  ]

  function handleLogout() {
    setOpen(false)
    logout()
    navigate(ROUTES.ROOT.absPath, { replace: true })
  }

  return (
    <Menu
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      align="start"
      label="Account"
      header={
        <Stack gap={1}>
          <Text as="span" size="sm" weight="medium" truncate>
            {user?.name ?? 'Kitchen'}
          </Text>
          <Text as="span" size="xs" tone="text-muted" truncate>
            {user?.email ?? subtitle}
          </Text>
        </Stack>
      }
      footer={
        <Button variant="ghost" fullWidth role="menuitem" onClick={handleLogout}>
          Log out
        </Button>
      }
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account and location"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          minWidth: 0,
        }}
      >
        <BrandTile name={restaurantName} size="sm" />
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0 }}>
          <Text as="span" size="base" weight="semibold">
            Kitchen
          </Text>
          {!compact && subtitle && (
            <Text as="span" size="xs" tone="text-muted" truncate>
              {subtitle}
            </Text>
          )}
        </span>
        <Box as="span" color="text-muted" style={{ display: 'inline-flex' }}>
          <ChevronDown size={16} aria-hidden="true" />
        </Box>
      </button>
    </Menu>
  )
}

export interface KitchenTopBarProps {
  active: KitchenView
  restaurantName: string
  branchName: string
  headerStats?: KitchenHeaderStats
}

/**
 * KitchenTopBar — the kitchen app's top bar, built to Figma 2108:429 / 2107:395 verbatim: the brand
 * logo tile + "Kitchen · restaurant · branch" (an account-menu trigger with a disclosure chevron), the
 * Orders / Menu / Dashboard pill `SegmentedControl` view switch, a spacer, the glanceable stats (avg
 * prep / served / late), and the dark clock pill. Replaces the old generic `AppShell` + `Tabs` header,
 * which used the wrong switch design (flagged in note-01).
 *
 * On a phone the stats collapse (they'd collide with the switch) and the brand subtitle hides, matching
 * the mobile frames 2115:683 / 2115:911.
 */
export function KitchenTopBar({ active, restaurantName, branchName, headerStats }: Readonly<KitchenTopBarProps>) {
  const navigate = useNavigate()
  const isPhone = useIsMobile()

  function goTo(view: KitchenView) {
    if (view !== active) navigate(VIEW_ROUTES[view])
  }

  return (
    <Box
      as="header"
      bg="panel"
      px={5}
      py={3}
      border="border"
      style={{ borderWidth: 0, borderBottomWidth: 1, position: 'sticky', top: 0, zIndex: 30 }}
    >
      <Row gap={4} align="center">
        <BrandAccount restaurantName={restaurantName} branchName={branchName} compact={isPhone} />

        <SegmentedControl<KitchenView>
          label="Kitchen views"
          variant="pill"
          value={active}
          onChange={goTo}
          options={VIEW_OPTIONS}
        />

        <Box style={{ flex: 1, minWidth: 0 }} />

        {!isPhone && headerStats && (
          <Row gap={6} align="center">
            <Stat value={headerStats.avgPrepToday} caption="avg prep today" />
            <Stat value={headerStats.servedToday} caption="served today" />
            <Stat
              value={`${headerStats.rightNowLate} late`}
              caption="right now"
              danger={headerStats.rightNowLate > 0}
            />
          </Row>
        )}

        <ClockPill />
      </Row>
    </Box>
  )
}
