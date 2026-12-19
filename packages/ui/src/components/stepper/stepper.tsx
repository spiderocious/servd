import { cn } from '@servd/core'
import { Check } from '@icons'

export interface StepperStep {
  /** Step label. */
  label: string
  /** Optional sub-label under the title. */
  sub?: string
}

export interface StepperProps {
  /** The steps, in order. */
  steps: StepperStep[]
  /** Index of the current step (0-based). Earlier steps render as done. */
  current: number
  /** Orientation. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

/**
 * Stepper — a wizard step indicator (done / current / upcoming). Built from the 3-step flows in
 * `new-table-drawer`, onboarding, and ai-snap processing. Presentational: the consumer owns `current`;
 * the Stepper reflects progress. Done steps show a check, the current step is brand-filled, upcoming are
 * muted; connectors fill up to the current step.
 */
export function Stepper({ steps, current, orientation = 'horizontal', className }: Readonly<StepperProps>) {
  const vertical = orientation === 'vertical'
  return (
    <ol
      className={cn('flex', vertical ? 'flex-col gap-[4px]' : 'items-start', className)}
      aria-label="Progress"
    >
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        const last = i === steps.length - 1
        return (
          <li
            key={step.label}
            className={cn('flex', vertical ? 'items-start gap-[12px]' : 'flex-1 flex-col items-center', !vertical && last && 'flex-none')}
            aria-current={active ? 'step' : undefined}
          >
            <div className={cn('flex', vertical ? 'flex-col items-center self-stretch' : 'w-full items-center')}>
              {!vertical && i > 0 && <span className={cn('h-[2px] flex-1', done || active ? 'bg-brand' : 'bg-border')} />}
              <span
                className={cn(
                  'flex size-[28px] shrink-0 items-center justify-center rounded-full border text-[13px] font-semibold transition-colors',
                  done && 'border-brand bg-brand text-white',
                  active && 'border-brand text-brand',
                  !done && !active && 'border-border text-text-muted',
                )}
              >
                {done ? <Check size={16} aria-hidden="true" /> : i + 1}
              </span>
              {!vertical && !last && <span className={cn('h-[2px] flex-1', done ? 'bg-brand' : 'bg-border')} />}
              {vertical && !last && <span className={cn('my-[2px] w-[2px] flex-1', done ? 'bg-brand' : 'bg-border')} />}
            </div>
            <div className={cn(vertical ? 'pb-[12px] pt-[2px]' : 'mt-[8px] text-center')}>
              <p className={cn('text-sm font-medium', active || done ? 'text-text' : 'text-text-muted')}>{step.label}</p>
              {step.sub && <p className="text-[13px] leading-[18px] text-text-muted">{step.sub}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
