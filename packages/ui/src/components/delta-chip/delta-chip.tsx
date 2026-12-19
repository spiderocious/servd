import { cn } from '@servd/core'
import { TrendingUp, TrendingDown } from '@icons'

export interface DeltaChipProps {
  /** The signed percentage (or value) change. Sign drives the direction + default tone. */
  value: number
  /** Format the number. Default `(v) => `${v > 0 ? '+' : ''}${v}%``. */
  format?: (v: number) => string
  /**
   * Whether an increase is good (green) or bad (red). Default `'up-good'` (sales). Use `'up-bad'` for
   * cost/refund metrics where an increase is negative.
   */
  polarity?: 'up-good' | 'up-bad'
  /** Hide the trend arrow, show only the number. */
  hideArrow?: boolean
  className?: string
}

/**
 * DeltaChip — an ↑/↓ percentage-change chip with a tone. Standalone (reports use it in table cells,
 * `report-ui.tsx`) AND composed by `StatCard` via its `delta` slot (RFC #6 #17). Positive/negative is
 * read from the sign of `value`; `polarity` decides whether up is green or red.
 */
export function DeltaChip({ value, format, polarity = 'up-good', hideArrow = false, className }: Readonly<DeltaChipProps>) {
  const up = value > 0
  const flat = value === 0
  const good = flat ? null : up === (polarity === 'up-good')
  const text = (format ?? ((v: number) => `${v > 0 ? '+' : ''}${v}%`))(value)
  const Arrow = up ? TrendingUp : TrendingDown

  return (
    <span
      className={cn(
        'inline-flex items-center gap-[2px] rounded-[6px] px-[6px] py-[2px] text-[13px] font-medium leading-[18px]',
        flat && 'bg-kbd-bg text-text-muted',
        good === true && 'bg-positive-bg text-positive',
        good === false && 'bg-negative-bg text-negative',
        className,
      )}
    >
      {!hideArrow && !flat && <Arrow size={14} aria-hidden="true" />}
      {text}
    </span>
  )
}
