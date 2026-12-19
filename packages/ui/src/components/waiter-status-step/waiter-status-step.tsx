import { cn } from '@servd/core'
import { Check } from '@icons'

export type StepState = 'done' | 'active' | 'pending'

export interface WaiterStatusStepProps {
  label: string
  subtitle?: string
  state: StepState
  className?: string
}

/**
 * WaiterStatusStep — a single step in a waiter call/status timeline: a state dot (done = filled check,
 * active = ring + inner dot, pending = empty) with a label and an optional subtitle. Ported from the
 * old frontend `ui/components/waiter-status-step.tsx`; same design + behavior, Tailwind in v4
 * shorthand; the `size-6` dot + `size-2` inner geometry kept exact.
 */
export function WaiterStatusStep({
  label,
  subtitle,
  state,
  className,
}: Readonly<WaiterStatusStepProps>) {
  return (
    <div className={cn('flex h-10 w-full items-center gap-3', className)}>
      <div
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border-2',
          state === 'done'
            ? 'border-positive bg-positive text-white'
            : state === 'active'
              ? 'border-brand bg-brand-muted'
              : 'border-border bg-panel',
        )}
      >
        {state === 'done' ? <Check size={12} /> : null}
        {state === 'active' ? <div className="size-2 rounded-full bg-brand" /> : null}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-sm leading-5',
            state === 'pending' ? 'text-text-muted' : 'font-medium text-text',
          )}
        >
          {label}
        </p>
        {subtitle && state !== 'pending' ? (
          <p className="text-[12px] leading-4 text-text-muted">{subtitle}</p>
        ) : null}
      </div>
    </div>
  )
}
