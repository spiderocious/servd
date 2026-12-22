import { cn } from '@servd/core'
import { ServiceBell, X } from '../../icons'

export interface CallReasonOption {
  id: string
  label: string
}

export interface CallWaiterSheetProps {
  /** e.g. "Table 2" — named in the sentence under the title. */
  tableLabel?: string
  reasons: CallReasonOption[]
  reasonId: string | null
  onReasonChange: (id: string | null) => void
  note: string
  onNoteChange: (note: string) => void
  /** Inline problem ("Couldn't send your request. Please try again."). */
  error?: string | null
  submitting?: boolean
  onSubmit: () => void
  onClose: () => void
}

/**
 * CallWaiterSheet — "Call a waiter" (Figma 2036:1712): a grab-handle bottom sheet on phone, a centred card
 * on tablet/desktop. Title + close, the sentence naming the table, "What do you need?" reason chips
 * (single-select, tap again to clear), an optional note field and the brand "Call waiter" button.
 */
export function CallWaiterSheet({
  tableLabel,
  reasons,
  reasonId,
  onReasonChange,
  note,
  onNoteChange,
  error,
  submitting = false,
  onSubmit,
  onClose,
}: Readonly<CallWaiterSheetProps>) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-overlay md:items-center md:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Call a waiter"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85dvh] w-full max-w-[440px] flex-col gap-4 overflow-y-auto rounded-t-3xl bg-panel px-4 pb-4 pt-3 shadow-[0_24px_48px_-12px_#00000040] md:rounded-3xl md:p-5"
      >
        <span aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-border-strong md:hidden" />

        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-[26px] leading-[30px] text-text">Call a waiter</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nav-item-active text-text">
            <X size={16} />
          </button>
        </div>

        <p className="text-sm leading-5 text-text-muted">
          The next free waiter will come to {tableLabel || 'your table'}. Tell them why so they bring the right thing.
        </p>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium leading-5 text-text">What do you need?</p>
          <div className="flex flex-wrap gap-2">
            {reasons.map((r) => {
              const selected = r.id === reasonId
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onReasonChange(selected ? null : r.id)}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center rounded-pill border px-4 text-[13px] font-medium leading-[18px] transition-colors',
                    selected ? 'border-brand bg-brand-muted text-brand' : 'border-border bg-panel text-text hover:bg-page',
                  )}
                >
                  {r.label}
                </button>
              )
            })}
          </div>
        </div>

        <label className="flex flex-col gap-1 rounded-xl bg-page px-4 py-3.5">
          <span className="text-sm font-medium leading-5 text-text">Add a note (optional)</span>
          <input
            value={note}
            maxLength={200}
            onChange={(e) => onNoteChange(e.target.value)}
            placeholder="e.g. We’re paying by transfer"
            className="bg-transparent text-[13px] leading-[18px] text-text outline-none placeholder:text-text-muted"
          />
        </label>

        {error ? (
          <p role="alert" className="text-sm text-text-danger">
            {error}
          </p>
        ) : null}

        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-brand px-5 text-[15px] font-semibold leading-5 text-text-on-dark hover:bg-brand-hover disabled:opacity-60"
        >
          <ServiceBell size={16} />
          Call waiter
        </button>
      </div>
    </div>
  )
}
