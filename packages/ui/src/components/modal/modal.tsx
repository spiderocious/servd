import { cn } from '@servd/core'
import { X } from '@icons'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export interface ModalProps {
  open: boolean
  title?: string
  onClose?: () => void
  children: ReactNode
  className?: string
  contentClassName?: string
  /** No header chrome (title row, hairline, close X) — the caller renders its own heading. Scrim click + Escape still close. */
  bare?: boolean
  /** Max panel width in px. Default 448 (`max-w-md`). */
  width?: number
}

/**
 * Modal — a centered dialog with a scrim, an optional header (title + close), and body-scroll lock
 * while open. Ported from the old frontend `ui/components/modal.tsx`; same design + behavior, Tailwind
 * in v4 shorthand (`shadow-[var(--shadow-2)]` → `shadow-modal`, `rounded-[var(--radius-card)]` →
 * `rounded-card`). Renders nothing when `open` is false.
 *
 * A11y: locks body scroll, closes on scrim click AND Escape, moves focus into the dialog on open and
 * restores it on close. The old component had `aria-modal="true"` but no Escape / focus handling — a
 * latent keyboard-a11y gap fixed in the rebuild (surfaced, like the CallCard dark-mode fix). A full
 * focus-TRAP (tab containment) is still a possible future enhancement.
 */
export function Modal({
  open,
  title,
  onClose,
  children,
  className,
  contentClassName,
  bare = false,
  width,
}: Readonly<ModalProps>) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Keep the latest onClose in a ref so the focus/scroll-lock effect can depend ONLY on `open`.
  // onClose is typically an inline arrow (new identity every parent render); if it were in the
  // effect's deps, every re-render — including each keystroke in a field inside the modal — would
  // tear down and re-run the effect, stealing focus back to the panel and dropping the next
  // character. Reading it through a ref keeps Escape working without that focus thrash.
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
      if (e.key === 'Escape') onCloseRef.current?.()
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
    <div
      className={cn('fixed inset-0 z-[60] flex items-center justify-center p-4', className)}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-black/[0.32]" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          'relative z-10 w-full max-w-md rounded-card bg-panel shadow-modal focus:outline-none',
          contentClassName,
        )}
        style={width !== undefined ? { maxWidth: width } : undefined}
      >
        {!bare && (title || onClose) ? (
          <div className="flex items-center justify-between border-b border-border px-5 pt-5 pb-4">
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

        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
