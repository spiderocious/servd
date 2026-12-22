import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Minus, Plus, Trash2, X } from '../../icons'

export interface BasketLine {
  key: string
  name: string
  /** "Classic, Rice, Plantain" — the chosen variation + sides. */
  options?: string
  /** Pre-formatted line total. */
  price: string
  qty: number
}

export interface BasketPanelProps {
  lines: BasketLine[]
  onQtyChange: (key: string, qty: number) => void
  note: string
  onNoteChange: (note: string) => void
  /** Pre-formatted totals; `null` while a quote is loading (shows "—"). */
  subtotal: string | null
  taxes: string | null
  total: string | null
  onClose: () => void
  /** Empties the basket (the trash button in the header). */
  onClear: () => void
  onCheckout: () => void
  /** Disables "Go to checkout" (e.g. while the quote is loading or failed). */
  checkoutDisabled?: boolean
  /** Inline problem under the totals (quote failed, item unavailable…). */
  error?: string | null
  /** The "Order in progress" card, rendered under the checkout button. */
  progress?: ReactNode
  className?: string
}

const SHADOW =
  'shadow-[0_72px_128px_#0000000f,0_32px_56px_#0000000a,0_16px_30px_#0000000a,0_9px_16px_#00000008,0_4px_8px_#00000005,0_2px_4px_#00000005,0_0_0_1px_#0505050a]'

function Stepper({ qty, name, onChange }: { qty: number; name: string; onChange: (qty: number) => void }) {
  return (
    <div className="flex h-9 w-[98px] shrink-0 items-center justify-center gap-2 rounded-pill bg-page px-4 text-text">
      <button type="button" aria-label={`Decrease ${name}`} onClick={() => onChange(qty - 1)} className="flex size-4 cursor-pointer items-center justify-center">
        <Minus size={16} />
      </button>
      <span className="w-[26px] text-center text-sm font-medium leading-5 tabular-nums">{qty}</span>
      <button type="button" aria-label={`Increase ${name}`} onClick={() => onChange(Math.min(99, qty + 1))} className="flex size-4 cursor-pointer items-center justify-center">
        <Plus size={16} />
      </button>
    </div>
  )
}

/**
 * BasketPanel — "Your basket" (Figma 105:21438 desktop / 105:25615 phone). On desktop it is a 478px card
 * FLOATING under the header at the right edge of the content (not a side panel; a transparent catcher
 * closes it on outside click). On phone it is a bottom sheet with a rounded top: as tall as its content, capped at 85% of the screen,
 * scrolling inside when longer. Inside: a 64px
 * header (close · title · clear), the lines with 98×36 steppers, the "Add note" block, Subtotal / Taxes /
 * Total, the brand "Go to checkout" button, then a `progress` slot for the "Order in progress" card.
 * Presentational: the app owns the lines, quote and handlers.
 */
export function BasketPanel({
  lines,
  onQtyChange,
  note,
  onNoteChange,
  subtotal,
  taxes,
  total,
  onClose,
  onClear,
  onCheckout,
  checkoutDisabled = false,
  error,
  progress,
  className,
}: Readonly<BasketPanelProps>) {
  const [editingNote, setEditingNote] = useState(false)
  const empty = lines.length === 0

  return (
    <>
      <button type="button" aria-label="Close basket" onClick={onClose} className="fixed inset-0 z-50 cursor-default bg-overlay max-md:bg-overlay md:bg-transparent" />
      <section
        role="dialog"
        aria-label="Your basket"
        className={cn(
          'fixed z-50 flex flex-col overflow-hidden bg-panel',
          'max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[85dvh] max-md:rounded-t-3xl max-md:pb-[env(safe-area-inset-bottom)]',
          'md:top-24 md:max-h-[calc(100dvh-8rem)] md:w-[478px] md:rounded-3xl md:right-[max(24px,calc((100vw-1200px)/2))]',
          SHADOW,
          className,
        )}
      >
        <header className="flex h-16 shrink-0 items-center justify-between p-4">
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-page text-text">
            <X size={16} />
          </button>
          <h2 className="font-display text-base leading-[21px] text-text">Your basket</h2>
          <button
            type="button"
            onClick={onClear}
            disabled={empty}
            aria-label="Empty basket"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-page text-text disabled:cursor-default disabled:opacity-40"
          >
            <Trash2 size={16} />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
          {empty ? (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-xl text-text">Your basket is empty</p>
              <p className="mt-1 text-sm text-text-muted">Pick a dish from the menu and it will show up here.</p>
            </div>
          ) : (
            <>
              <ul className="flex flex-col gap-4 border-b border-border px-4 pb-4">
                {lines.map((l) => (
                  <li key={l.key} className="flex items-center gap-4 border-b-[0.5px] border-border pb-4 last:border-b-0 last:pb-0">
                    <div className="flex min-w-0 flex-1 flex-col gap-3.5">
                      <div className="flex flex-col gap-px">
                        <p className="font-display text-base leading-5 text-text">{l.name}</p>
                        {l.options ? <p className="text-sm leading-5 text-text-muted">{l.options}</p> : null}
                      </div>
                      <p className="text-sm font-medium leading-5 text-text-secondary">{l.price}</p>
                    </div>
                    <Stepper qty={l.qty} name={l.name} onChange={(q) => onQtyChange(l.key, q)} />
                  </li>
                ))}
              </ul>

              <div className="px-4">
                {editingNote ? (
                  <label className="flex flex-col gap-1 rounded-lg bg-page p-4">
                    <span className="text-sm font-medium leading-5 text-text">Add note</span>
                    <textarea
                      autoFocus
                      value={note}
                      maxLength={240}
                      rows={2}
                      onChange={(e) => onNoteChange(e.target.value)}
                      onBlur={() => setEditingNote(false)}
                      placeholder="Leave a note for the kitchen"
                      className="resize-none bg-transparent text-sm leading-5 text-text outline-none placeholder:text-text-muted"
                    />
                  </label>
                ) : (
                  <button type="button" onClick={() => setEditingNote(true)} className="flex w-full cursor-pointer flex-col rounded-lg bg-page py-4 pl-4 pr-8 text-left">
                    <span className="text-sm font-medium leading-5 text-text">Add note</span>
                    <span className={cn('truncate text-sm leading-5', note ? 'text-text' : 'text-text-muted')}>{note || 'Leave a note for the kitchen'}</span>
                  </button>
                )}
              </div>

              <dl className="flex flex-col gap-2 p-4 text-sm leading-5">
                <div className="flex items-center justify-between text-text-muted">
                  <dt>Subtotal</dt>
                  <dd>{subtotal ?? '—'}</dd>
                </div>
                <div className="flex items-center justify-between text-text-muted">
                  <dt>Taxes</dt>
                  <dd>{taxes ?? '—'}</dd>
                </div>
                <div className="flex items-center justify-between font-medium text-text">
                  <dt>Total</dt>
                  <dd>{total ?? '—'}</dd>
                </div>
              </dl>

              {error ? (
                <p role="alert" className="px-4 text-sm text-text-danger">
                  {error}
                </p>
              ) : null}

              <div className="px-4">
                <button
                  type="button"
                  onClick={onCheckout}
                  disabled={checkoutDisabled}
                  className="flex h-10 w-full cursor-pointer items-center justify-center rounded-pill bg-brand px-4 text-sm font-medium text-text-on-dark transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Go to checkout
                </button>
              </div>
            </>
          )}

          {progress ? <div className="px-4 pb-4">{progress}</div> : <div className="pb-2" />}
        </div>
      </section>
    </>
  )
}
