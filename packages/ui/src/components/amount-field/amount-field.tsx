import { cn } from '@servd/core'

export interface AmountFieldProps {
  /** Digits (and an optional decimal point) as typed, no currency symbol. */
  value: string
  onChange: (value: string) => void
  /** The currency symbol shown before the figure, e.g. "₦". */
  symbol: string
  id?: string
  'aria-label'?: string
  /** Marks the field invalid (red border). */
  invalid?: boolean
  autoFocus?: boolean
  className?: string
}

/**
 * AmountField — a large money input ("₦850,000"): the symbol is fixed, the figure is typed as digits and shown
 * with thousands separators. Emits the raw digit string (`"850000"`), so the caller parses it. Pairs with a
 * "Withdraw all" link in its label row.
 */
export function AmountField({ value, onChange, symbol, id, invalid = false, autoFocus, className, ...rest }: Readonly<AmountFieldProps>) {
  const [whole = '', frac] = value.split('.')
  const shown = (whole === '' ? '' : Number(whole).toLocaleString('en-NG')) + (frac !== undefined ? `.${frac}` : '')
  return (
    <div
      className={cn(
        'flex h-[56px] items-center gap-[2px] rounded-input border bg-panel px-[16px] text-[24px] font-medium text-text focus-within:border-brand',
        invalid ? 'border-negative' : 'border-border',
        className,
      )}
    >
      <span aria-hidden="true">{symbol}</span>
      <input
        id={id}
        aria-label={rest['aria-label'] ?? 'Amount'}
        inputMode="decimal"
        autoFocus={autoFocus}
        value={shown}
        placeholder="0"
        onChange={(e) => {
          const raw = e.target.value.replace(/,/g, '').replace(/[^\d.]/g, '')
          const [w = '', ...f] = raw.split('.')
          onChange(f.length > 0 ? `${w}.${f.join('').slice(0, 2)}` : w)
        }}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-text-muted"
      />
    </div>
  )
}
