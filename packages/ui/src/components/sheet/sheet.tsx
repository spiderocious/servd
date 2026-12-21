import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { X } from '@icons'
import { useBreakpoint } from '../../primitives/layout/responsive/responsive'

export interface SheetProps {
  open: boolean
  onClose: () => void
  /** Header title. */
  title: string
  /** Muted line under the title, e.g. "Step 1 of 3 · Where is this table?". */
  subtitle?: string
  /** Content pinned directly under the header (a stepper, tabs…), full width, with a bottom hairline. */
  belowHeader?: ReactNode
  /** Sticky footer actions, right-aligned; stays at the bottom while the body scrolls. */
  footer?: ReactNode
  /** Panel width in px on tablet/desktop. Default 520. Phone is always full screen. */
  width?: number
  children: ReactNode
  className?: string
}

/**
 * Sheet — a task panel: a right-hand panel on tablet/desktop and a **full-screen** page on phone, with a
 * header (title + subtitle + close), an optional strip under it, a scrolling body and a **sticky footer**.
 * Built for multi-step create flows and result panels (Figma "Drawer" 2164:13813 → 15241). Differs from
 * `Drawer` (title-only header, bottom sheet on phone, no footer slot) by being a full task surface. Locks
 * body scroll, closes on scrim click and Escape, moves focus in on open and back on close. Sits at `z-[60]`, above the owner phone bottom-nav (`z-50`), so its sticky footer is never covered. Sits at `z-[60]`, above the owner phone bottom-nav (`z-50`), so its sticky footer is never covered.
 */
export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  belowHeader,
  footer,
  width = 520,
  children,
  className,
}: Readonly<SheetProps>) {
  const panelRef = useRef<HTMLDivElement>(null)
  const isPhone = useBreakpoint() === 'base'

  // Read onClose through a ref so the focus/scroll-lock effect depends only on `open` (an inline arrow
  // would otherwise re-run it every render and steal focus from a field mid-keystroke — see Modal).
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    const prevFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [open])

  if (!open) return null

  return (
    <div className={cn('fixed inset-0 z-[60]', className)} role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/[0.32]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        tabIndex={-1}
        style={isPhone ? undefined : { width }}
        className={cn(
          'absolute flex flex-col bg-panel shadow-drawer focus:outline-none',
          isPhone ? 'inset-0' : 'top-0 right-0 h-full max-w-full',
        )}
      >
        <div className="flex shrink-0 items-center gap-3 px-6 py-[18px]">
          <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center gap-0.5">
            <h2 className="truncate text-base font-medium leading-6 tracking-[-0.6%] text-text">{title}</h2>
            {subtitle ? <p className="truncate text-[13px] leading-[18px] text-text-muted">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-text transition-colors hover:bg-page focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {belowHeader ? <div className="shrink-0 border-b border-border px-6 pb-4 pt-1">{belowHeader}</div> : null}

        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-6">{children}</div>

        {footer ? (
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-border bg-panel px-6 pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}
