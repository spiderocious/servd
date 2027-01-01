import { useId } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { ChevronDown } from '@icons'

export interface AccordionItemProps {
  /** The always-visible header content (clickable to toggle). */
  header: ReactNode
  /** Whether the panel is expanded. */
  open: boolean
  /** Toggle request. */
  onToggle: () => void
  /** Optional trailing content in the header row, before the chevron (e.g. a status badge). */
  headerExtra?: ReactNode
  /** The collapsible body. */
  children: ReactNode
  disabled?: boolean
  className?: string
}

/**
 * AccordionItem — one expand/collapse panel: a header button that toggles a body region with a height
 * transition, and a chevron that rotates when open. Built from the `ExpandedItem` / `CollapsedItem`
 * pattern in `owner-menu-add-manual-screen.tsx:378` (menu-variant rows that expand to edit). Controlled
 * — the consumer owns `open`, so several can be composed into a single-open or multi-open group without
 * the component dictating the policy.
 *
 * The height transition uses a `grid-template-rows: 0fr → 1fr` trick so it animates to the content's
 * natural height without measuring (token-only, no JS height math).
 */
export function AccordionItem({
  header,
  open,
  onToggle,
  headerExtra,
  children,
  disabled = false,
  className,
}: Readonly<AccordionItemProps>) {
  const bodyId = useId()
  return (
    <div className={cn('overflow-hidden rounded-[12px] border border-border bg-panel', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        disabled={disabled}
        onClick={onToggle}
        className={cn(
          'flex w-full items-center gap-[12px] px-[16px] py-[14px] text-left transition-colors',
          'focus-visible:outline-none focus-visible:bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1',
          'disabled:cursor-not-allowed disabled:opacity-50',
          !disabled && 'hover:bg-page',
        )}
      >
        <span className="min-w-0 flex-1 text-sm font-medium text-text">{header}</span>
        {headerExtra && <span className="shrink-0">{headerExtra}</span>}
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={cn('shrink-0 text-text-muted transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      <div
        id={bodyId}
        role="region"
        className={cn('grid transition-[grid-template-rows] duration-200 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-border px-[16px] py-[14px] text-sm text-text">{children}</div>
        </div>
      </div>
    </div>
  )
}

export interface AccordionProps {
  /** The `AccordionItem`s (or any nodes) to stack with a consistent gap. */
  children: ReactNode
  className?: string
}

/**
 * Accordion — a thin vertical stack wrapper for `AccordionItem`s with a consistent gap. Grouping
 * policy (single-open vs multi-open) is the consumer's, expressed through each item's `open`/`onToggle`.
 */
export function Accordion({ children, className }: Readonly<AccordionProps>) {
  return <div className={cn('flex flex-col gap-[8px]', className)}>{children}</div>
}
