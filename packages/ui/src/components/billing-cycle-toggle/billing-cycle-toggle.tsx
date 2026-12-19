import { cn } from '@servd/core'

export type BillingCycle = 'monthly' | 'quarterly' | 'annually'

export interface BillingCycleToggleProps {
  value: BillingCycle
  onChange: (value: BillingCycle) => void
  className?: string
}

const OPTIONS: ReadonlyArray<{ id: BillingCycle; label: string }> = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly' },
  { id: 'annually', label: 'Annually' },
]

/**
 * BillingCycleToggle — the Monthly / Quarterly / Annually segmented control on the plans screen, with
 * a "2 months free" badge on the annual option. Ported from the old frontend
 * `ui/components/billing-cycle-toggle.tsx`; same design + behavior, Tailwind in v4 shorthand. The
 * `h-[46px]` container geometry is kept exact; the option set + badge copy match the old component.
 */
export function BillingCycleToggle({
  value,
  onChange,
  className,
}: Readonly<BillingCycleToggleProps>) {
  return (
    <div
      className={cn(
        'inline-flex h-[46px] items-center rounded-pill border border-border bg-page p-1',
        className,
      )}
    >
      {OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={cn(
            'relative inline-flex h-full items-center gap-1.5 rounded-pill px-5 text-sm font-medium leading-5 transition-all',
            value === opt.id ? 'bg-brand text-white' : 'text-text-muted hover:text-text',
          )}
        >
          {opt.label}
          {opt.id === 'annually' ? (
            <span className="inline-flex h-5 items-center whitespace-nowrap rounded-full bg-positive-bg px-1.5 text-[11px] font-semibold leading-none text-positive">
              2 months free
            </span>
          ) : null}
        </button>
      ))}
    </div>
  )
}
