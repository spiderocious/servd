import { cn } from '@servd/core'

export interface FilterTab<T extends string> {
  /** Stable id — also the value passed to `onChange`. */
  id: T
  /** Visible label. */
  label: string
  /** Optional count shown after the label. */
  count?: number
}

export interface FilterTabsProps<T extends string> {
  tabs: FilterTab<T>[]
  value: T
  onChange: (id: T) => void
  /** Accessible name for the group. */
  label?: string
  className?: string
}

/**
 * FilterTabs — the segmented **pill-group status filter** (Figma `6237:17403`): a grey `kbd-bg` track
 * with a white pill behind the active tab, each tab showing a label + a muted count. This is the
 * dashboard / payouts "All · Setting up · Active …" filter. It is NOT the underline `Tabs` (those are
 * for section/sub-tab navigation like Settings → Profile/Payouts/Security).
 */
export function FilterTabs<T extends string>({ tabs, value, onChange, label, className }: Readonly<FilterTabsProps<T>>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('inline-flex items-center gap-1 rounded-[9px] bg-kbd-bg p-[3px]', className)}
    >
      {tabs.map((t) => {
        const active = t.id === value
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={cn(
              'flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1',
              active ? 'bg-panel shadow-[0_1px_2px_rgba(0,0,0,0.06)]' : 'hover:bg-panel/50',
            )}
          >
            <span className={cn('text-[14px] leading-5', active ? 'text-text' : 'text-text-muted')}>{t.label}</span>
            {typeof t.count === 'number' ? (
              <span className="text-[13px] leading-[18px] text-text-muted">{t.count}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
