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

/** One board column: a sticky header + a vertical, scrollable stack of cards. */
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
        'flex w-[320px] shrink-0 flex-col rounded-[12px] border border-border bg-page',
        className,
      )}
    >
      <header className="sticky top-0 z-[1] flex items-center gap-[8px] rounded-t-[12px] border-b border-border bg-page px-[14px] py-[12px]">
        {accentClassName && <span className={cn('size-[8px] shrink-0 rounded-full', accentClassName)} aria-hidden="true" />}
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold text-text">{title}</h3>
        {count !== undefined && <span className="shrink-0 text-sm tabular-nums text-text-muted">{count}</span>}
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-[10px] overflow-y-auto p-[12px]">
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
 * Board — a horizontal lane layout for a kanban-style flow (New / Cooking / Ready — the kitchen orders
 * board, `kitchen-orders-board-screen.tsx`). `Board` lays columns left-to-right and **scrolls
 * horizontally on narrow viewports**; `BoardColumn` is a lane with a sticky header and a vertical
 * scroll of cards. The cards are consumer content (e.g. the app-local `KitchenTicket`) — Board is pure
 * layout and holds no drag-and-drop (that's app logic if a screen adds it).
 */
export function Board({ children, className }: Readonly<BoardProps>) {
  return (
    <div className={cn('flex h-full min-h-0 gap-[16px] overflow-x-auto pb-[8px]', className)}>
      {children}
    </div>
  )
}
