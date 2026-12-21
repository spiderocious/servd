import type { ReactNode } from 'react'
import { cn } from '@servd/core'

export interface BoardColumnProps {
  /** Column heading (e.g. "Cooking"). */
  title: ReactNode
  /** Optional count shown after the title. */
  count?: number
  /** Optional accent dot/bar color token class (e.g. `bg-warning`) for the column header. */
  accentClassName?: string
  /** The column's cards (consumer-supplied — e.g. app-local `KitchenTicket`s). */
  children: ReactNode
  /** Shown when the column has no cards. */
  emptyState?: ReactNode
  className?: string
}

/**
 * One board column: a header + a vertical stack of cards. The column is sized by its grid cell in
 * `Board` (an equal 1/3 share on tablet/desktop, full width when stacked on phone) — it never sets its
 * own width. On `md`+ the card area scrolls independently inside a fixed-height board; on phone the
 * whole page scrolls and the column grows to its content.
 */
export function BoardColumn({
  title,
  count,
  accentClassName,
  children,
  emptyState,
  className,
}: Readonly<BoardColumnProps>) {
  return (
    <section
      className={cn(
        'flex min-w-0 flex-col rounded-[12px] border border-border bg-page md:min-h-0',
        className,
      )}
    >
      <header className="sticky top-0 z-[1] flex items-center gap-[8px] rounded-t-[12px] border-b border-border bg-page px-[14px] py-[12px]">
        {accentClassName && <span className={cn('size-[8px] shrink-0 rounded-full', accentClassName)} aria-hidden="true" />}
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-text">{title}</h3>
        {count !== undefined && <span className="shrink-0 text-sm tabular-nums text-text-muted">{count}</span>}
      </header>
      <div className="flex flex-col gap-[10px] p-[12px] md:min-h-0 md:flex-1 md:overflow-y-auto">
        {children}
        {emptyState}
      </div>
    </section>
  )
}

export interface BoardProps {
  /** The columns (`BoardColumn`s). */
  children: ReactNode
  className?: string
}

/**
 * Board — the status-column layout for a kanban-style flow (New / Preparing / Ready — the kitchen
 * orders board, `kitchen-board-screen.tsx`). The columns are **equal and fill the full width** — a
 * 1/3 share each on tablet/desktop (`md`+, matching Figma 2107:418) — and **stack into a single
 * full-width column on phone** (`base`, matching Figma 2115:683), never a fixed-width horizontally
 * scrolling lane. On `md`+ the board takes the full available height and each column's card area
 * scrolls independently; on phone the board grows to its content and the page scrolls. `BoardColumn`
 * is a column with a header and a vertical stack of cards. The cards are consumer content (e.g. the
 * app-local `KitchenTicket`) — Board is pure layout and holds no drag-and-drop (that's app logic if a
 * screen adds it).
 */
export function Board({ children, className }: Readonly<BoardProps>) {
  return (
    <div
      className={cn(
        'grid w-full grid-cols-1 gap-[16px] md:h-full md:min-h-0 md:grid-cols-3 md:overflow-hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}
