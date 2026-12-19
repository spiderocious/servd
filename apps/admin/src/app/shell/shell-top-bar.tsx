import { Row, Spacer, Text } from '@servd/ui'
import { Sun, Moon, ShieldUser } from '@icons'
import { useTheme } from '../theme/theme-provider'
import { AccountMenu } from './account-menu'

/** A 36px square icon button used across the top bar (theme toggle). */
const ICON_BTN =
  'flex size-[36px] shrink-0 items-center justify-center rounded-[8px] text-text-muted transition-colors hover:bg-page'

/**
 * The admin top bar. It sits inside the content panel (same construction as the owner top bar). Left:
 * a small platform mark + the page title. The trailing theme-toggle + account cluster is
 * `ShellTopBarActions`, placed by AppShell's `headerExtra`.
 */
export function ShellTopBarHeader({ title }: { title: string }) {
  return (
    <Row gap={3} align="center" className="min-w-0">
      <span className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] bg-badge-bg text-brand">
        <ShieldUser size={16} />
      </span>
      <Text as="h1" size="sm" tone="text-muted" truncate>
        {title}
      </Text>
      <Spacer grow />
    </Row>
  )
}

/** The trailing cluster: theme toggle + account menu. Goes in AppShell's `headerExtra`. */
export function ShellTopBarActions() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Row gap={4} align="center">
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
