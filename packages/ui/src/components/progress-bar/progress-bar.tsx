import { cn } from '@servd/core'

export interface ProgressBarProps {
  /** Completed amount. */
  value: number
  /** Total amount. Default 100. */
  max?: number
  /** Bar height. Default `md`. */
  size?: 'sm' | 'md'
  /** Fill color token class. Default `bg-brand`. */
  fillClassName?: string
  /** Accessible name. */
  label?: string
  className?: string
}

/**
 * ProgressBar — a determinate progress track ("1 of 4 done"). Built from the owner onboarding checklist
 * (`owner-dashboard-screen.tsx`). Clamps `value` into `[0, max]` and exposes the ARIA progressbar role.
 */
export function ProgressBar({ value, max = 100, size = 'md', fillClassName = 'bg-brand', label, className }: Readonly<ProgressBarProps>) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      className={cn('w-full overflow-hidden rounded-full bg-page', size === 'sm' ? 'h-[6px]' : 'h-[8px]', className)}
    >
      <div className={cn('h-full rounded-full transition-[width] duration-300', fillClassName)} style={{ width: `${pct}%` }} />
    </div>
  )
}
