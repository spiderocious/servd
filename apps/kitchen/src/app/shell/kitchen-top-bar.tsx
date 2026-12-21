import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { useAuth } from '@servd/api'
import {
  BrandTile,
  Box,
  Button,
  Grid,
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

/** One glanceable header figure (value + caption), right-aligned. Figma 2107:407 (desktop header). */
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
 * One mobile stat — a bordered, centered card (Figma 2115:733). On the phone the three stats sit as
 * equal cards in the Controls band below the header, not as bare figures in the bar.
 */
function MobileStat({ value, caption, danger }: { value: React.ReactNode; caption: string; danger?: boolean }) {
  return (
    <Box
      bg="page"
      border="border"
      px={3}
      py={2}
      style={{ borderWidth: 1, borderRadius: 12 }}
    >
      <Stack gap={1} align="center">
        <Text size="lg" weight="semibold" tone={danger ? 'text-danger' : 'text'} align="center">
          {value}
        </Text>
        <Text size="xs" tone="text-muted" align="center">
          {caption}
        </Text>
      </Stack>
    </Box>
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
}: {
  restaurantName: string
  branchName: string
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
          {subtitle && (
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
 * Phone and desktop are two different top-chrome layouts (Figma 2107:395 vs 2115:684 + 2115:732):
 * - **Desktop** is one bar: brand + view switch + stats + clock, all in a single row.
 * - **Phone** is a *simple* bar (brand + chevron + clock only — no switch, no stats), with the view
 *   switch and the three stats moved into a separate full-width "Controls" band *below* the bar. The
 *   old build crammed the switch into the phone bar and dropped the stats entirely.
 */
export function KitchenTopBar({ active, restaurantName, branchName, headerStats }: Readonly<KitchenTopBarProps>) {
  const navigate = useNavigate()
  const isPhone = useIsMobile()

  function goTo(view: KitchenView) {
    if (view !== active) navigate(VIEW_ROUTES[view])
  }

  const viewSwitch = (
    <SegmentedControl<KitchenView>
      label="Kitchen views"
      variant="pill"
      fill={isPhone}
      value={active}
      onChange={goTo}
      options={VIEW_OPTIONS}
    />
  )

  return (
    <>
      <Box
        as="header"
        bg="panel"
        px={isPhone ? 4 : 5}
        py={3}
        border="border"
        style={{ borderWidth: 0, borderBottomWidth: 1, position: 'sticky', top: 0, zIndex: 30 }}
      >
        <Row gap={4} align="center">
          {/* Shrinkable so the brand subtitle truncates on a narrow phone instead of shoving the clock
              off-screen (Figma 2115:684 truncates it to "… Lekki Pha…"). */}
          <Box style={{ flex: '0 1 auto', minWidth: 0, overflow: 'hidden' }}>
            <BrandAccount restaurantName={restaurantName} branchName={branchName} />
          </Box>

          {/* Desktop: the switch rides in the bar between the brand and the stats. */}
          {!isPhone && viewSwitch}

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

      {/* Phone: the view switch + stats live in their own full-width band below the bar (Figma
          2115:732). The switch stretches to equal thirds; the stats are three equal bordered cards. */}
      {isPhone && (
        <Box bg="page" px={4} pt={3} pb={4}>
          <Stack gap={3}>
            {viewSwitch}
            {headerStats && (
              <Grid cols={3} gap={2}>
                <MobileStat value={headerStats.avgPrepToday} caption="avg prep today" />
                <MobileStat value={headerStats.servedToday} caption="served today" />
                <MobileStat
                  value={`${headerStats.rightNowLate} late`}
                  caption="right now"
                  danger={headerStats.rightNowLate > 0}
                />
              </Grid>
            )}
          </Stack>
        </Box>
      )}
    </>
  )
}
