import { useState } from 'react'
import { cn } from '@servd/core'
import { Menu } from '../menu/menu'
import type { MenuItem } from '../menu/menu'

export interface NumberedPaginationProps {
  /** Current page (1-based). */
  page: number
  /** Total number of pages. */
  pages: number
  /** Called with the page the user picked. */
  onPage: (page: number) => void
  /** The left-hand summary, e.g. "Showing 8 of 412 sales". */
  summary: string
  /** Phone layout: Previous / Next only (no numbered links). */
  compact?: boolean
  /** Optional rows-per-page selector (current value + change handler + options). */
  rows?: number
  onRows?: (rows: number) => void
  rowsOptions?: readonly number[]
  /** Chevron-only Previous/Next (‹ 1 2 ›), as on the Tables list — instead of the text buttons. */
  arrows?: boolean
  /** Prefix for the rows control, e.g. "Rows per page" (default shows "10 rows"). */
  rowsLabel?: string
  className?: string
}

const DEFAULT_ROWS = [10, 25, 50] as const

/** The page numbers to show: all when ≤ 7, else 1 … window … last, with `null` marking an ellipsis. */
export function pageWindow(page: number, pages: number): Array<number | null> {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  const out: Array<number | null> = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(pages - 1, page + 1)
  if (start > 2) out.push(null)
  for (let p = start; p <= end; p++) out.push(p)
  if (end < pages - 1) out.push(null)
  out.push(pages)
  return out
}

/**
 * NumberedPagination — "Showing 8 of 412 sales  ‹ Previous  1 2 3 … 52  Next ›" with an optional
 * rows-per-page selector. Presentational: the consumer owns page/rows state and the (server) paging. The
 * phone layout collapses to Previous / Next. Built for the Finance sales history (C-03) and the Tables
 * list (C-02); distinct from `Pagination` (first/prev/"1 / 4"/next/last, used inside DataTable).
 */
export function NumberedPagination({
  page,
  pages,
  onPage,
  summary,
  compact = false,
  rows,
  onRows,
  rowsOptions = DEFAULT_ROWS,
  arrows = false,
  rowsLabel,
  className,
}: Readonly<NumberedPaginationProps>) {
  const [rowsOpen, setRowsOpen] = useState(false)
  const last = Math.max(1, pages)

  const step = (label: string, target: number, disabled: boolean, glyph: 'prev' | 'next') => (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={() => onPage(target)}
      className={cn(
        'inline-flex h-[32px] items-center gap-[4px] rounded-input px-[10px] text-sm text-text transition-colors hover:bg-page',
        'disabled:cursor-default disabled:text-text-muted disabled:opacity-50 disabled:hover:bg-transparent',
      )}
    >
      {arrows ? (
        <span aria-hidden="true" className="text-[18px] leading-none">{glyph === 'prev' ? '‹' : '›'}</span>
      ) : (
        <>
          {glyph === 'prev' ? <span aria-hidden="true">‹</span> : null}
          {glyph === 'prev' ? 'Previous' : 'Next'}
          {glyph === 'next' ? <span aria-hidden="true">›</span> : null}
        </>
      )}
    </button>
  )

  const rowsItems: MenuItem[] =
    rows !== undefined && onRows
      ? rowsOptions.map((r) => ({ label: `${r} rows`, selected: r === rows, onSelect: () => onRows(r) }))
      : []

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex w-full flex-wrap items-center gap-x-[16px] gap-y-[8px] text-sm leading-5', className)}
    >
      <p className="min-w-0 flex-1 tabular-nums text-text-muted">{summary}</p>

      {rows !== undefined && onRows ? (
        <Menu open={rowsOpen} onClose={() => setRowsOpen(false)} items={rowsItems} align="end" positioning="fixed" label="Rows per page">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={rowsOpen}
            onClick={() => setRowsOpen((v) => !v)}
            className="flex items-center gap-[4px] text-text-muted transition-colors hover:text-text"
          >
            {rowsLabel ? `${rowsLabel}  ${rows}` : `${rows} rows`} <span aria-hidden="true">˅</span>
          </button>
        </Menu>
      ) : null}

      <div className="flex items-center gap-[4px]">
        {step('Previous page', page - 1, page <= 1, 'prev')}
        {compact ? null : (
          <ul className="flex items-center gap-[2px]">
            {pageWindow(page, last).map((p, i) =>
              p === null ? (
                <li key={`gap-${i}`} aria-hidden="true" className="px-[6px] text-text-muted">
                  …
                </li>
              ) : (
                <li key={p}>
                  <button
                    type="button"
                    aria-label={`Page ${p}`}
                    aria-current={p === page ? 'page' : undefined}
                    onClick={() => onPage(p)}
                    className={cn(
                      'inline-flex h-[32px] min-w-[32px] items-center justify-center rounded-input px-[8px] text-sm tabular-nums transition-colors',
                      p === page ? 'bg-brand-muted font-medium text-brand' : 'text-text hover:bg-page',
                    )}
                  >
                    {p}
                  </button>
                </li>
              ),
            )}
          </ul>
        )}
        {step('Next page', page + 1, page >= last, 'next')}
      </div>
    </nav>
  )
}
