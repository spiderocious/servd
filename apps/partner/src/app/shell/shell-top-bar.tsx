import { Row, Spacer, Text } from '@servd/ui'
import { PanelLeft, Search } from '@icons'
import { AccountMenu } from './account-menu'

/**
 * The partner top bar (inside the content panel). Design (6237:17356): a sidebar-collapse glyph + the
 * current page name on the left, a search box in the middle, and the account cluster on the right.
 * Light-mode only (no theme toggle — repo rule).
 */
export function ShellTopBarHeader({ title }: { title: string }) {
  return (
    <Row gap={3} align="center" className="min-w-0 w-full">
      <span className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] text-text-muted">
        <PanelLeft size={18} />
      </span>
      <Text as="span" size="sm" tone="text-muted" truncate>
        {title}
      </Text>
      <Spacer grow />
      {/* Search box (centre). Visual for now — a global search is a later step. */}
      <label className="flex h-[36px] w-full max-w-[420px] items-center gap-2 rounded-[10px] bg-page px-3 text-text-muted">
        <Search size={16} />
        <input
          type="search"
          placeholder="Search restaurants, payouts…"
          aria-label="Search"
          className="min-w-0 flex-1 bg-transparent text-[14px] text-text outline-none placeholder:text-text-muted"
        />
        <span className="rounded-[6px] bg-panel px-[6px] py-[2px] text-[12px] text-text-muted">⌘K</span>
      </label>
      <Spacer grow />
    </Row>
  )
}

/** The trailing cluster: the account menu. Goes in AppShell's `headerExtra`. */
export function ShellTopBarActions() {
  return (
    <Row gap={4} align="center">
      <AccountMenu />
    </Row>
  )
}
