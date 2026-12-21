import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { useBreakpoint } from '../../primitives/layout/responsive/responsive'

export interface WideModalProps {
  open: boolean
  onClose: () => void
  /** Accessible name of the dialog (it has no fixed title bar — the header is a slot). */
  label: string
  /** The whole header row (breadcrumb, status, close button…). The modal doesn't render a close button. */
  header: ReactNode
  /** Sticky action bar along the bottom (tinted surface + top hairline). */
  footer?: ReactNode
  /** Max width in px on desktop. Default 1000. Phone is always full screen. */
  maxWidth?: number
  children: ReactNode
  className?: string
}

/**
 * WideModal — a large centred dialog for editing a record side by side (Figma "QR modal" 198:50072):
 * a header slot, a scrolling body, and a tinted sticky footer. On **phone it becomes a full-screen page**
 * (the consumer stacks/tabs its content) with the footer pinned to the bottom. Locks body scroll, closes on
 * scrim click and Escape, moves focus in on open and back on close. Sits at `z-[60]`, above the owner phone bottom-nav (`z-50`), so its sticky footer is never covered.
 */
export function WideModal({
  open,
  onClose,
  label,
  header,
  footer,
  maxWidth = 1000,
  children,
  className,
}: Readonly<WideModalProps>) {
  const panelRef = useRef<HTMLDivElement>(null)
  const isPhone = useBreakpoint() === 'base'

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
    <div
      className={cn('fixed inset-0 z-[60] flex items-center justify-center', isPhone ? '' : 'p-6', className)}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div className="absolute inset-0 bg-black/[0.32]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        tabIndex={-1}
        style={isPhone ? undefined : { maxWidth }}
        className={cn(
          'relative z-10 flex w-full flex-col overflow-hidden bg-panel focus:outline-none',
          isPhone ? 'h-full' : 'max-h-full rounded-[16px] shadow-modal',
        )}
      >
        <div className="shrink-0">{header}</div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer ? (
          <div className="shrink-0 border-t border-border bg-page px-6 pb-[max(16px,env(safe-area-inset-bottom))] pt-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}
