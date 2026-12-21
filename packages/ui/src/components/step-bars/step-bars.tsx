import { cn } from '@servd/core'
import { Check } from '@icons'

export interface StepBarsStep {
  /** Step label shown under its bar. */
  label: string
}

export interface StepBarsProps {
  /** The steps, in order. */
  steps: StepBarsStep[]
  /** Index of the current step (0-based). Earlier steps render as done (green check). */
  current: number
  className?: string
}

/**
 * StepBars — a compact wizard progress strip: one thin bar per step (brand-filled up to and including
 * the current step) with a numbered badge + label underneath. Done steps show a green check, the current
 * step a brand badge and a bolder label, upcoming steps an outlined badge. It sits under a sheet's header
 * (Figma "New table" 2164:13813 / 14262 / 14740). Presentational: the consumer owns `current`.
 */
export function StepBars({ steps, current, className }: Readonly<StepBarsProps>) {
  return (
    <ol className={cn('flex w-full items-start gap-2', className)} aria-label="Progress">
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={step.label} className="flex min-w-0 flex-1 flex-col gap-2" aria-current={active ? 'step' : undefined}>
            <span className={cn('block h-1 w-full rounded-[2px]', done || active ? 'bg-brand' : 'bg-kbd-bg')} />
            <span className="flex items-center gap-1.5">
              <span
                className={cn(
                  'flex size-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-semibold leading-3',
                  done && 'bg-positive-solid text-white',
                  active && 'bg-brand text-white',
                  !done && !active && 'border border-border text-text-muted',
                )}
              >
                {done ? <Check size={12} aria-hidden="true" /> : i + 1}
              </span>
              <span
                className={cn(
                  'truncate text-xs leading-4',
                  active ? 'font-semibold text-text' : 'font-medium text-text-muted',
                )}
              >
                {step.label}
              </span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
