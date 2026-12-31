import { cn } from '@servd/core'

export interface StepPipsProps {
  /** Total number of steps. */
  total: number
  /** 1-based index of the current step. Steps before it render as "done", after as "upcoming". */
  current: number
  /** Accessible label, e.g. "Step 1 of 2". */
  label?: string
  className?: string
}

/**
 * StepPips — the onboarding **step indicator** from the Servd sign-up wizard (Figma `6238:19885`):
 * a short row of 4px-tall rounded bars. The current step is a wide brand bar (28px); upcoming steps
 * are short muted bars (16px, `border-subtle`); completed steps are short brand bars at 40% opacity.
 * This is NOT a full-width progress bar.
 */
export function StepPips({ total, current, label, className }: Readonly<StepPipsProps>) {
  return (
    <div role="group" aria-label={label ?? `Step ${current} of ${total}`} className={cn('flex items-center gap-1.5', className)}>
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1
        const state = n < current ? 'done' : n === current ? 'current' : 'upcoming'
        return (
          <span
            key={n}
            aria-hidden
            className={cn(
              'h-1 rounded-[2px]',
              state === 'current' ? 'w-7 bg-brand' : 'w-4',
              state === 'done' && 'bg-brand opacity-40',
              state === 'upcoming' && 'bg-border',
            )}
          />
        )
      })}
    </div>
  )
}
