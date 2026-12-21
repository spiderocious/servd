import { useState } from 'react'
import { Box, Row, Spacer, Text, useBreakpoint } from '@servd/ui'
import { Search, Volume2, VolumeX, Sun, Moon, PanelLeft, Bell } from '@icons'
import { useTheme } from '../theme/theme-provider'
import { AccountMenu } from './account-menu'
import { RestaurantSwitcher } from './restaurant-switcher'
import { SearchModal } from './search-modal'
import { useSound } from './use-sound'

/** A 36px square icon button used across the top bar (sidebar toggle, sound, theme). */
const ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-[8px] text-text-muted transition-colors hover:bg-page'

/** A 36px round icon button — the mobile header's search/notification affordances (Figma 2042:7076). */
const ROUND_ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-page'

/**
 * The owner top bar, matching Figma `Servd / Top bar` (170:6680): it sits *inside* the content panel.
 * Left — a sidebar-toggle glyph + the page title (14px muted). Centre — the global search pill (⌘K).
 * The trailing sound / theme / account cluster is `ShellTopBarActions`, placed by AppShell's
 * `headerExtra`. The header slot stretches, so we lay out `[toggle + title] · <spacer> · [search] ·
 * <spacer>` to centre the search pill.
 */
export function ShellTopBarHeader({ title }: { title: string }) {
  const [searchOpen, setSearchOpen] = useState(false)
  // Two distinct headers by breakpoint (Figma):
  //  • phone (`base`, <768): the Mobile top bar (2042:7076) — a branch switcher on the left, with the
  //    search / bell / account cluster trailing (rendered by `ShellTopBarActions`). The page TITLE is
  //    not in the header on phone; it sits in the page body. No sidebar toggle (the bottom bar navigates).
  //  • tablet/desktop: the Top bar (170:6680) — a sidebar-collapse toggle + page title + a centred ⌘K
  //    search pill.
  const isPhone = useBreakpoint() === 'base'

  if (isPhone) {
    return (
      <>
        {/* The branch switcher fills the leading space; it's already a labelled dropdown trigger. */}
        <Box className="min-w-0 flex-1">
          <RestaurantSwitcher />
        </Box>
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      </>
    )
  }

  return (
    <>
      <Row gap={5} align="center" className="w-full">
        {/* Left: sidebar toggle + page title. The toggle is wired by AppShell's rail state via a CSS
            custom event — see `ShellTopBarActions` note; here it just renders the affordance. */}
        <Row gap={5} align="center" className="min-w-0 shrink-0">
          <SidebarToggle />
          <Text as="h1" size="sm" tone="text-muted" truncate>
            {title}
          </Text>
        </Row>

        <Spacer />

        {/* Centre: the search pill — opens the ⌘K modal. */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search"
          className="flex shrink-0 items-center gap-[10px] rounded-[10px] px-[10px] py-[6px] text-left transition-colors hover:bg-page"
        >
          <Search size={18} className="shrink-0 text-text-muted" />
          <Text as="span" size="base" tone="text-muted">
            Search orders, menus, tables…
          </Text>
          <Box as="span" className="flex items-center rounded-[6px] bg-kbd-bg px-[6px] py-[2px]">
            <Text as="span" size="xs" weight="medium" tone="text-muted">
              ⌘K
            </Text>
          </Box>
        </button>

        <Spacer />
      </Row>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

/**
 * The desktop sidebar-collapse toggle. AppShell owns the actual collapse (its tablet rail / desktop
 * sidebar is breakpoint-driven), so this toggle lets the user pin the rail collapsed on desktop. It
 * dispatches a window event the shell listens for; the button itself stays dumb chrome.
 */
function SidebarToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      className={ICON_BTN}
      onClick={() => window.dispatchEvent(new CustomEvent('servd:toggle-rail'))}
    >
      <PanelLeft size={20} />
    </button>
  )
}

/**
 * The trailing header cluster. On phone (Figma mobile top bar): search + notifications + account. On
 * tablet/desktop: sound + theme + account (theme lives in the "More · Appearance" row on phone, so it's
 * dropped from the phone header). Goes in AppShell's `headerExtra`.
 */
export function ShellTopBarActions() {
  const { theme, toggleTheme } = useTheme()
  const { enabled: soundOn, toggle: toggleSound } = useSound()
  const [searchOpen, setSearchOpen] = useState(false)
  const isPhone = useBreakpoint() === 'base'

  if (isPhone) {
    return (
      <>
        <Row gap={2} align="center">
          <button type="button" aria-label="Search" onClick={() => setSearchOpen(true)} className={ROUND_ICON_BTN}>
            <Search size={20} />
          </button>
          <button type="button" aria-label="Notifications" className={ROUND_ICON_BTN}>
            <Bell size={20} />
          </button>
          <AccountMenu />
        </Row>
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      </>
    )
  }

  return (
    <Row gap={4} align="center">
      <button
        type="button"
        aria-label={soundOn ? 'Mute notifications' : 'Unmute notifications'}
        aria-pressed={soundOn}
        onClick={toggleSound}
        className={ICON_BTN}
      >
        {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
      <button
        type="button"
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        onClick={toggleTheme}
        className={ICON_BTN}
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <AccountMenu />
    </Row>
  )
}
