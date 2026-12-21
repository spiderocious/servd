import { cn } from '@servd/core'
import { ChevronLeft, ChevronRight } from '../../icons'

export interface PageNavProps {
  /** Current page (1-based). */
  page: number
  /** Total number of pages. */
  pages: number
  /** Called when the user navigates to a page. */
  onPage: (page: number) => void
  /** Pages to show on each side of the current page before collapsing to `…`. Default 1. */
  siblingCount?: number
  className?: string
}

/** A gap in the page list, rendered as a non-interactive `…`. */
const GAP = 'gap' as const
type PageSlot = number | typeof GAP

/**
 * Build the page list: always the first and last page, the current page with `siblingCount` neighbours
 * on each side, and a `…` gap wherever a run of two or more pages is hidden. e.g. for page 6 of 150
 * with one sibling: `1 … 5 [6] 7 … 150`. A gap that would hide a *single* page is replaced by that
 * page, so the control never shows `1 … 2` and its width stays steady as the user pages through.
 */
function pageSlots(page: number, pages: number, siblingCount: number): PageSlot[] {
  // Collect the page numbers to show, de-duplicated and in order: 1, last, and current ± siblings.
  const shown = new Set<number>([1, pages])
  for (let p = page - siblingCount; p <= page + siblingCount; p++) {
    if (p >= 1 && p <= pages) shown.add(p)
  }
  const sorted = [...shown].sort((a, b) => a - b)

  // Walk the sorted pages, inserting a gap (or the single bridging page) where numbers skip.
  const slots: PageSlot[] = []
  let prev = 0
  for (const p of sorted) {
    if (prev !== 0) {
      if (p - prev === 2) slots.push(prev + 1) // one page hidden → show it, don't collapse to `…`
      else if (p - prev > 2) slots.push(GAP)
    }
    slots.push(p)
    prev = p
  }
  return slots
}

/**
 * PageNav — numbered page navigation: `‹ 1 … 5 6 [7] 8 9 … 150 ›`. The current page is a filled
 * brand chip; the rest are ghost buttons; hidden runs collapse to a `…`. Prev/next arrows sit at the
 * ends and disable at the bounds. Presentational — the consumer owns page state and emits via `onPage`.
 * A richer sibling of `Pagination` (which shows only `« ‹ page / pages › »` + a rows-per-page menu);
 * use this when the user needs to jump straight to a numbered page.
 */
export function PageNav({ page, pages, onPage, siblingCount = 1, className }: Readonly<PageNavProps>) {
  if (pages <= 1) return null
  const slots = pageSlots(page, pages, siblingCount)

  const arrow = (label: string, glyph: React.ReactNode, target: number, disabled: boolean) => (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={() => onPage(target)}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-input text-text-muted transition-colors',
        'hover:bg-page hover:text-text',
        'disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-muted',
      )}
    >
      {glyph}
    </button>
  )

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center gap-[2px] whitespace-nowrap', className)}
    >
      {arrow('Previous page', <ChevronLeft size={16} />, page - 1, page <= 1)}

      {slots.map((slot, i) =>
        slot === GAP ? (
          <span
            key={`gap-${i}`}
            aria-hidden="true"
            className="inline-flex h-9 min-w-9 items-center justify-center px-[2px] text-sm text-text-muted"
          >
            …
          </span>
        ) : (
          <button
            key={slot}
            type="button"
            aria-label={`Page ${slot}`}
            aria-current={slot === page ? 'page' : undefined}
            onClick={() => onPage(slot)}
            className={cn(
              'inline-flex h-9 min-w-9 items-center justify-center rounded-input px-[8px] text-sm tabular-nums transition-colors',
              slot === page
                ? 'bg-brand font-semibold text-white'
                : 'text-text-muted hover:bg-page hover:text-text',
            )}
          >
            {slot}
          </button>
        ),
      )}

      {arrow('Next page', <ChevronRight size={16} />, page + 1, page >= pages)}
    </nav>
  )
}
