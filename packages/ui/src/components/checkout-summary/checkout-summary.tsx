import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { ChevronLeft, Minus, Plus } from '../../icons'
import type { BasketLine } from '../basket-panel'

export interface CheckoutSummaryProps {
  lines: BasketLine[]
  onQtyChange: (key: string, qty: number) => void
  subtotal: string | null
  taxes: string | null
  total: string | null
  onBack: () => void
  /** Final button — places the order. */
  onCheckout: () => void
  checkoutLabel?: string
  checkoutLoading?: boolean
  checkoutDisabled?: boolean
  /** Inline problem (order could not be placed…). */
  error?: string | null
  /** Optional extra field(s) above the totals — e.g. the guest-name input when the table requires it. */
  extra?: ReactNode
  className?: string
}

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
 * CheckoutSummary — the full-page "Order summary" (Figma 1:2066 desktop / 105:23631 phone): a "Back to
 * basket" bar, the display-face title, the lines with steppers, Subtotal / Taxes (VAT) / Total and the
 * brand "Checkout" button, in a 600px centred column. Presentational; the app places the order.
 */
export function CheckoutSummary({
  lines,
  onQtyChange,
  subtotal,
  taxes,
  total,
  onBack,
  onCheckout,
  checkoutLabel = 'Checkout',
  checkoutLoading = false,
  checkoutDisabled = false,
  error,
  extra,
  className,
}: Readonly<CheckoutSummaryProps>) {
  return (
    <div className={cn('fixed inset-0 z-50 overflow-y-auto bg-panel', className)}>
      <header className="border-b border-border">
        <div className="mx-auto flex h-[71px] w-full max-w-[1200px] items-center px-4 md:px-6 xl:px-0">
          <button type="button" onClick={onBack} className="flex cursor-pointer items-center gap-3 text-sm font-medium text-text">
            <span className="flex size-10 items-center justify-center rounded-full bg-page">
              <ChevronLeft size={16} />
            </span>
            Back to basket
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[600px] px-4 pb-16 pt-12 md:px-0 md:pt-[56px]">
        <h1 className="font-display text-2xl leading-8 tracking-[-0.02em] text-text">Order summary</h1>

        <ul className="mt-8 flex flex-col">
          {lines.map((l) => (
            <li key={l.key} className="flex items-center gap-4 border-b-[0.5px] border-border py-4">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-sm font-medium leading-5 text-text">{l.name}</p>
                {l.options ? <p className="text-sm leading-5 text-text-muted">{l.options}</p> : null}
                <p className="text-sm leading-5 text-text-disabled">{l.price}</p>
              </div>
              <Stepper qty={l.qty} name={l.name} onChange={(q) => onQtyChange(l.key, q)} />
            </li>
          ))}
        </ul>

        {extra ? <div className="pt-6">{extra}</div> : null}

        <dl className="flex flex-col gap-2 border-t border-border py-4 text-sm leading-5">
          <div className="flex items-center justify-between text-text-muted">
            <dt>Subtotal</dt>
            <dd>{subtotal ?? '—'}</dd>
          </div>
          <div className="flex items-center justify-between text-text-muted">
            <dt>Taxes (VAT)</dt>
            <dd>{taxes ?? '—'}</dd>
          </div>
          <div className="flex items-center justify-between font-medium text-text">
            <dt>Total</dt>
            <dd>{total ?? '—'}</dd>
          </div>
        </dl>

        {error ? (
          <p role="alert" className="pb-3 text-sm text-text-danger">
            {error}
          </p>
        ) : null}

        <button
          type="button"
          onClick={onCheckout}
          disabled={checkoutDisabled || checkoutLoading}
          className="flex h-10 w-full cursor-pointer items-center justify-center rounded-pill bg-brand px-4 text-sm font-medium text-text-on-dark transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {checkoutLoading ? 'Sending to the kitchen…' : checkoutLabel}
        </button>
      </main>
    </div>
  )
}
