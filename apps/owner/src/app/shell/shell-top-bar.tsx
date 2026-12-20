import { useState } from 'react'
import { Box, Row, Spacer, Text, useBreakpoint } from '@servd/ui'
import { Search, Volume2, VolumeX, Sun, Moon, PanelLeft } from '@icons'
import { useTheme } from '../theme/theme-provider'
import { AccountMenu } from './account-menu'
import { SearchModal } from './search-modal'
import { useSound } from './use-sound'

/** A 36px square icon button used across the top bar (sidebar toggle, sound, theme). */
const ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-[8px] text-text-muted transition-colors hover:bg-page'

/**
 * The owner top bar, matching Figma `Servd / Top bar` (170:6680): it sits *inside* the content panel.
 * Left — a sidebar-toggle glyph + the page title (14px muted). Centre — the global search pill (⌘K).
 * The trailing sound / theme / account cluster is `ShellTopBarActions`, placed by AppShell's
 * `headerExtra`. The header slot stretches, so we lay out `[toggle + title] · <spacer> · [search] ·
 * <spacer>` to centre the search pill.
 */
export function ShellTopBarHeader({ title }: { title: string }) {
  const [searchOpen, setSearchOpen] = useState(false)
  // On phone the panel header has no room for the full centred search pill alongside the title + the
  // trailing sound/theme/account cluster — Figma mobile shows a compact bar (brand/title + a search
  // ICON + account). Collapse the pill to an icon button on `base`; keep the full pill at md+. Also hide
  // the (non-functional) PanelLeft toggle on phone, where AppShell already renders its own hamburger.
  const isPhone = useBreakpoint() === 'base'

  return (
    <>
      <Row gap={5} align="center" className="w-full">
        {/* Left: sidebar toggle (desktop/tablet only) + page title. */}
        <Row gap={5} align="center" className="min-w-0 shrink-0">
          {!isPhone && (
            <button type="button" aria-label="Toggle sidebar" className={ICON_BTN}>
              <PanelLeft size={20} />
            </button>
          )}
          <Text as="h1" size="sm" tone="text-muted" truncate>
            {title}
          </Text>
        </Row>

        <Spacer />

        {isPhone ? (
          // Phone: search collapses to a single icon button (opens the same ⌘K modal).
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className={ICON_BTN}
          >
            <Search size={20} />
          </button>
        ) : (
          <>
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
          </>
        )}
      </Row>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

/** The trailing cluster: sound toggle, theme toggle, account menu. Goes in AppShell's `headerExtra`. */
export function ShellTopBarActions() {
  const { theme, toggleTheme } = useTheme()
  const { enabled: soundOn, toggle: toggleSound } = useSound()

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
