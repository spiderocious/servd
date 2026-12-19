import { useState } from 'react'
import { cn } from '@servd/core'
import { Menu } from '../menu/menu'
import type { MenuItem } from '../menu/menu'

export interface PaginationProps {
  /** Current page (1-based). */
  page: number
  /** Total number of pages. */
  pages: number
  /** Called when the user navigates to a page (first/prev/next/last). */
  onPage: (page: number) => void
  /** Total item count, shown as "{total} {noun}". */
  total: number
  /** Singular / plural noun for the count, e.g. `['item', 'items']`. */
  noun: readonly [string, string]
  /** Current rows-per-page value. */
  rows: number
  /** Called when the rows-per-page selection changes. */
  onRows: (rows: number) => void
  /** The rows-per-page options. Default `[10, 20, 50, 100]`. */
  rowsOptions?: readonly number[]
  className?: string
}

const DEFAULT_ROWS_OPTIONS = [10, 20, 50, 100] as const

/**
 * Pagination — `« ‹ page / pages › »` + a total count + a rows-per-page selector. Built from the real
 * list footer in `owner-menu-group-screen.tsx:622` (first/prev/page-of/next/last + "{total} {noun}" +
 * "{rows} rows" dropdown). Composed by `DataTable` via its pagination slot, and usable standalone under
 * any list. The rows-per-page popover uses the upgraded `Menu` with `positioning="fixed"` so it escapes
 * the table's overflow.
 */
export function Pagination({
  page,
  pages,
  onPage,
  total,
  noun,
  rows,
  onRows,
  rowsOptions = DEFAULT_ROWS_OPTIONS,
  className,
}: Readonly<PaginationProps>) {
  const [open, setOpen] = useState(false)

  const nav = (label: string, glyph: string, target: number, disabled: boolean) => (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={() => onPage(target)}
      className={cn(
        'text-text-muted transition-colors hover:text-text',
        'disabled:cursor-default disabled:opacity-40 disabled:hover:text-text-muted',
      )}
    >
      {glyph}
    </button>
  )

  const rowsItems: MenuItem[] = rowsOptions.map((r) => ({
    label: `${r} rows`,
    selected: r === rows,
    onSelect: () => onRows(r),
  }))

  return (
    <div
      className={cn(
        'flex w-full items-center pt-[8px] text-sm leading-5 whitespace-nowrap text-text-muted',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-[16px]">
        {nav('First page', '«', 1, page <= 1)}
        {nav('Previous page', '‹', page - 1, page <= 1)}
        <span className="tabular-nums text-text">
          {page} / {pages}
        </span>
        {nav('Next page', '›', page + 1, page >= pages)}
        {nav('Last page', '»', pages, page >= pages)}
      </div>

      <p className="shrink-0 tabular-nums">
        {total} {total === 1 ? noun[0] : noun[1]}
      </p>

      <div className="flex min-w-0 flex-1 justify-end">
        <Menu
          open={open}
          onClose={() => setOpen(false)}
          items={rowsItems}
          align="end"
          positioning="fixed"
          label="Rows per page"
        >
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-[4px] transition-colors hover:text-text"
          >
            {rows} rows <span aria-hidden="true">˄</span>
          </button>
        </Menu>
      </div>
    </div>
  )
}
