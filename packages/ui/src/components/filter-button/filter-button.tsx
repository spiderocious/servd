import { cn } from '@servd/core'
import { SlidersHorizontal } from '@icons'

export interface FilterButtonProps {
  /** `applied` (with a `count`) shows the brand fill + count chip; `open` shows the pressed border. */
  state?: 'default' | 'open' | 'applied'
  /** Active filter count — the chip only shows when `state="applied"` and `count > 0`. */
  count?: number
  onClick?: () => void
  className?: string
}

/**
 * FilterButton — the pill button that opens a filter sheet and reflects how many filters are applied.
 * Ported from the old frontend `ui/components/filter-button.tsx`; same design + behavior, Tailwind in
 * v4 shorthand. Token colors → shorthands; the `h-[38px]`/`min-w-[20px]` geometry is kept exact.
 */
export function FilterButton({
  state = 'default',
  count,
  onClick,
  className,
}: Readonly<FilterButtonProps>) {
  const isApplied = state === 'applied' && count !== undefined && count > 0
  const isOpen = state === 'open'

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-[38px] items-center gap-1.5 rounded-pill border px-3 text-sm font-medium leading-5 transition-colors',
        isApplied
          ? 'border-brand bg-brand text-white'
          : isOpen
            ? 'border-border-strong bg-page text-text'
            : 'border-border bg-panel text-text hover:bg-page',
        className,
      )}
    >
      <SlidersHorizontal size={15} />
      <span>Filters</span>
      {isApplied ? (
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1 text-xs font-semibold leading-none text-brand">
          {count}
        </span>
      ) : null}
    </button>
  )
}
