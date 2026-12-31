import { cn } from '@servd/core'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { X } from '@icons'
import { Button } from '../../primitives/button/button'

export interface FilterSheetProps {
  open: boolean
  /** Sheet title, e.g. "Filter orders". */
  title: string
  /** The filter fields (usually a column of labelled Selects). */
  children: ReactNode
  /** Label for the primary apply button, e.g. "Show 12 orders". */
  applyLabel: string
  /** Label for the reset button. Default "Clear all". */
  clearLabel?: string
  onApply: () => void
  onClear: () => void
  onClose: () => void
}

/**
 * FilterSheet — a filter overlay: a bottom sheet on mobile, a centered modal on desktop (same responsive
 * pattern as `ConfirmDialog`), with a titled header + close, a body of filter fields, and a two-button
 * footer ("Clear all" + a primary "Apply"). Figma 6340:125801. Presentational — the caller owns the
 * fields and the filter state.
 */
export function FilterSheet({
  open,
  title,
  children,
  applyLabel,
  clearLabel = 'Clear all',
  onApply,
  onClear,
  onClose,
}: Readonly<FilterSheetProps>) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-black/[0.32]" onClick={onClose} aria-hidden="true" />

      <div
        className={cn(
          'relative z-10 flex w-full flex-col bg-panel shadow-modal',
          'rounded-t-[20px] sm:max-w-sm sm:rounded-card',
          'animate-[confirm-dialog-in_180ms_ease-out] motion-reduce:animate-none',
        )}
      >
        {/* Header */}
        <div className="flex items-center border-b border-border px-[16px] py-[18px]">
          <p className="min-w-0 flex-1 text-[16px] font-medium leading-6 tracking-[-0.096px] text-text">
            {title}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className="text-text-muted">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-[20px] px-[16px] pt-[24px] pb-[8px]">{children}</div>

        {/* Footer */}
        <div className="flex gap-[10px] border-t border-border px-[24px] pt-[16px] pb-[max(28px,env(safe-area-inset-bottom))]">
          <Button variant="secondary" weight="medium" fullWidth onClick={onClear}>
            {clearLabel}
          </Button>
          <Button weight="medium" fullWidth onClick={onApply}>
            {applyLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
