import { Fragment } from 'react'
import { cn } from '@servd/core'
import { ChevronRight } from '../../icons'

export interface TabItem {
  /** Stable id — also the React key and the value passed to `onChange`. */
  id: string
  /** Visible label. */
  label: string
  /** Optional count chip after the label. */
  count?: number
}

export interface TabsProps {
  /** The tabs. */
  tabs: TabItem[]
  /** The active tab id. */
  value: string
  /** Called with the chosen tab id. */
  onChange: (id: string) => void
  /** Accessible name for the tablist. */
  label?: string
  /**
   * Stepper style — a `›` chevron between tabs and a brand-coloured count chip on the active step
   * (Figma orders board 181:7381). The default is the plain underline tab bar.
   */
  stepper?: boolean
  className?: string
}

/**
 * Tabs — an in-page underline tab bar with optional count chips. Built from the real section tabs in
 * `owner-menu-group-screen.tsx:1417` (`role="tablist"` with `border-b` under the row, each tab a
 * `-mb-px border-b-2` button; active = text + underline in `text-primary`; count in a `kbd-bg` chip).
 * For **in-page content sections** (menu sections, settings areas). NOT app navigation — that's AppShell
 * (`tabs` shape) / `WaiterTabBar`.
 */
export function Tabs({ tabs, value, onChange, label, stepper = false, className }: Readonly<TabsProps>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        // The strip scrolls horizontally on its own when the tabs overflow (narrow/mobile), instead of
        // forcing the whole page to scroll on the x-axis (note-2 #19). `scrollbar-none` hides the bar;
        // the tabs stay keyboard- and swipe-reachable.
        'flex min-w-0 items-center gap-[8px] overflow-x-auto scrollbar-none border-b border-border',
        className,
      )}
    >
      {tabs.map((t, i) => {
        const active = t.id === value
        return (
          <Fragment key={t.id}>
            {stepper && i > 0 ? (
              <ChevronRight size={16} className="shrink-0 text-text-disabled" aria-hidden="true" />
            ) : null}
            <button
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(t.id)}
              className={cn(
                '-mb-px flex shrink-0 items-center gap-[8px] border-b-2 px-[6px] pb-[10px] pt-[8px] text-sm font-medium leading-5 whitespace-nowrap transition-colors',
                'focus-visible:outline-none focus-visible:text-text focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1',
                active ? 'border-text text-text' : 'border-transparent text-text-muted hover:text-text',
              )}
            >
              {t.label}
              {t.count !== undefined && (
                <span
                  className={cn(
                    'rounded-[99px] px-[7px] py-px text-[11px] font-semibold leading-[14px] tabular-nums',
                    stepper && active ? 'bg-badge-bg text-brand' : 'bg-kbd-bg text-text-muted',
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          </Fragment>
        )
      })}
    </div>
  )
}
