import { cn } from '@servd/core'
import { X } from '@icons'
import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useBreakpoint } from '../../primitives/layout/responsive/responsive'

export type DrawerDirection = 'right' | 'bottom'

/** Panel width for a `right` drawer. `md` (480px) is the standard width (the design's form/detail
 * drawers — QR, sale, payout, table, tax/role editors) and the default; `sm` (320px) is an opt-in
 * compact width for a deliberately slim panel. Ignored for `bottom`. */
export type DrawerSize = 'sm' | 'md'

export interface DrawerProps {
  open: boolean
  /**
   * Anchor side. **Omit for the responsive default** — a **bottom sheet on phone (`base`, <md)** and a
   * **right drawer at `md`+** (Drawer owns this switch, like AppShell/DataTable own theirs). Pass an
   * explicit `'right'` or `'bottom'` to pin it at all widths (override wins — back-compat).
   */
  direction?: DrawerDirection
  size?: DrawerSize
  title?: string
  onClose?: () => void
  children: ReactNode
  className?: string
  contentClassName?: string
  /** No header chrome (title row, hairline, close X). A bottom sheet shows a drag handle instead; the caller renders its own heading. */
  bare?: boolean
}

const RIGHT_WIDTH: Record<DrawerSize, string> = {
  sm: 'w-80',
  md: 'w-[480px]',
}

const scrimStyle: CSSProperties = {
  transition: 'opacity var(--motion-drawer) var(--easing-in-out)',
}
const panelStyle: CSSProperties = {
  transition: 'transform var(--motion-drawer) var(--easing-out)',
}

/**
 * Drawer — a side (`right`) or bottom sheet panel with a scrim, an optional header, a scrollable body,
 * and body-scroll lock while open. Ported from the old frontend `ui/components/drawer.tsx`; same
 * design + behavior, Tailwind in v4 shorthand (`shadow-modal`, `rounded-l/t-drawer`). The scrim/panel
 * transitions use the `--motion-drawer` / easing tokens via inline style, as the old component did.
 *
 * **Responsive (default):** with no `direction` prop, Drawer is a **bottom sheet on phone** and a **right
 * drawer at md+** — it owns this switch (as AppShell owns sidebar↔rail↔drawer and DataTable owns
 * row↔card), so callers don't branch per screen. An explicit `direction` pins the anchor at all widths.
 *
 * A11y: locks body scroll, closes on scrim click AND Escape, moves focus into the panel on open and
 * restores it on close. The old component had `aria-modal="true"` but no Escape / focus handling — a
 * latent keyboard-a11y gap fixed in the rebuild (surfaced, like the CallCard dark-mode fix). A full
 * focus-TRAP (tab containment) is still a possible future enhancement.
 */
export function Drawer({
  open,
  direction,
  size = 'md',
  title,
  onClose,
  children,
  className,
  contentClassName,
  bare = false,
}: Readonly<DrawerProps>) {
  const panelRef = useRef<HTMLDivElement>(null)
  // Responsive default (no explicit `direction`): bottom sheet on phone, right drawer at md+. An
  // explicit prop pins it at all widths (back-compat — existing callers that pass 'right'/'bottom' are
  // unchanged). `useBreakpoint` is SSR-safe (defaults to `lg` → `right`), so no hydration surprise.
  const isPhone = useBreakpoint() === 'base'
  const effectiveDirection: DrawerDirection = direction ?? (isPhone ? 'bottom' : 'right')

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className={cn('fixed inset-0 z-[60]', className)}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/[0.32]"
        onClick={onClose}
        aria-hidden="true"
        style={scrimStyle}
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          'absolute flex flex-col bg-panel shadow-modal focus:outline-none',
          effectiveDirection === 'right'
            ? `top-0 right-0 h-full ${RIGHT_WIDTH[size]} max-w-full rounded-l-drawer`
            : 'right-0 bottom-0 left-0 max-h-[90dvh] rounded-t-drawer',
          contentClassName,
        )}
        style={panelStyle}
      >
        {bare && effectiveDirection === 'bottom' ? (
          <div className="flex shrink-0 justify-center pt-3" aria-hidden="true">
            <span className="h-1 w-9 rounded-full bg-border" />
          </div>
        ) : null}
        {!bare && (title || onClose) ? (
          <div className="flex shrink-0 items-center justify-between border-b border-border px-5 pt-5 pb-4">
            {title ? (
              <h2 className="text-[17px] font-semibold leading-6 text-text">{title}</h2>
            ) : null}
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-page"
              >
                <X size={16} />
              </button>
            ) : null}
          </div>
        ) : null}
        <div className={cn('flex-1 overflow-y-auto', bare ? 'px-4 pt-[13px] pb-7' : 'p-5')}>{children}</div>
      </div>
    </div>
  )
}
