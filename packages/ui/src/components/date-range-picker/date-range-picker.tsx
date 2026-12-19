import { useState } from 'react'
import { cn } from '@servd/core'
import { ChevronDown, Clock } from '@icons'
import { Menu } from '../menu/menu'
import type { MenuItem } from '../menu/menu'

export interface DateRangeOption {
  /** Stable value passed to `onChange`. */
  value: string
  /** Visible label, e.g. "Last 7 days". */
  label: string
}

export interface DateRangePickerProps {
  /** The currently selected range value. */
  value: string
  /** Called with the chosen range value. */
  onChange: (value: string) => void
  /** The preset ranges. Default Today / Last 7 / Last 30 / This month. */
  options?: DateRangeOption[]
  /**
   * Optional resolved span shown after the label, e.g. "· 28 Nov – 4 Dec" (report-ui shows this). A
   * presentational hint; the picker does not compute dates.
   */
  rangeLabel?: string
  /** Show the leading clock glyph. Default true. */
  withIcon?: boolean
  className?: string
}

const DEFAULT_OPTIONS: DateRangeOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: 'mtd', label: 'This month' },
]

/**
 * DateRangePicker — a pill trigger that opens a `Menu` of preset date ranges. Built from the real range
 * pickers in `owner-dashboard-screen.tsx:31` and `owner-orders-screen.tsx:382` (preset ranges — Today /
 * Last 7 / Last 30 / This month — not a two-calendar custom range; the resolved span is shown as a
 * label, see `report-ui.tsx:73`). The popover uses the upgraded `Menu` with `positioning="fixed"` so it
 * escapes toolbar/overflow clipping. A custom-range calendar is a deferred follow-up (flag if a screen
 * needs it) — today's screens select presets only.
 */
export function DateRangePicker({
  value,
  onChange,
  options = DEFAULT_OPTIONS,
  rangeLabel,
  withIcon = true,
  className,
}: Readonly<DateRangePickerProps>) {
  const [open, setOpen] = useState(false)
  const current = options.find((o) => o.value === value)

  const items: MenuItem[] = options.map((o) => ({
    label: o.label,
    selected: o.value === value,
    onSelect: () => onChange(o.value),
  }))

  return (
    <Menu
      open={open}
      onClose={() => setOpen(false)}
      items={items}
      align="end"
      positioning="fixed"
      label="Date range"
      className={cn('shrink-0', className)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-[6px] rounded-[999px] border border-border px-[14px] py-[10px]',
          'text-sm font-medium leading-5 whitespace-nowrap text-text transition-colors hover:bg-page',
        )}
      >
        {withIcon && <Clock size={16} className="shrink-0 text-text-muted" aria-hidden="true" />}
        <span>{current?.label ?? value}</span>
        {rangeLabel && <span className="text-text-muted">· {rangeLabel}</span>}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={cn('shrink-0 text-text-muted transition-transform', open && 'rotate-180')}
        />
      </button>
    </Menu>
  )
}
