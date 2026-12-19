import { cn } from '@servd/core'
import { useEffect } from 'react'
import { Button } from '../../primitives/button/button'

export interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * ConfirmDialog — the one confirm surface for destructive / irreversible actions: a centered dialog on
 * desktop, a bottom sheet on mobile, with a title, description, and Cancel / Confirm buttons. Closes
 * on scrim click and Escape; locks body scroll while open. Ported from the old frontend
 * `ui/components/confirm-dialog.tsx`; same design + behavior, Tailwind in v4 shorthand. Uses the
 * `confirm-dialog-in` keyframe (defined in theme.css) and the shared `Button`.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}: Readonly<ConfirmDialogProps>) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-black/[0.32]" onClick={onCancel} aria-hidden="true" />

      <div
        className={cn(
          'relative z-10 w-full bg-panel shadow-modal',
          'rounded-t-drawer p-5 pb-[max(20px,env(safe-area-inset-bottom))]',
          'sm:max-w-sm sm:rounded-card sm:p-5',
          'animate-[confirm-dialog-in_180ms_ease-out] motion-reduce:animate-none',
        )}
      >
        <h2 className="text-[17px] font-semibold leading-6 text-text">{title}</h2>
        {description ? (
          <p className="mt-2 text-sm leading-5 text-text-muted">{description}</p>
        ) : null}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
