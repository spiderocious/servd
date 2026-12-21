import { cn } from '@servd/core'
import { Minus, Plus } from '@icons'

export interface NumberStepperProps {
  /** Current value. */
  value: number
  /** Called with the next value (already clamped to `min`/`max`). */
  onChange: (value: number) => void
  /** Lowest allowed value. Default 1. */
  min?: number
  /** Highest allowed value. Default 99. */
  max?: number
  /** Increment per press. Default 1. */
  step?: number
  /** Accessible name of the group, e.g. "Seats". */
  label: string
  disabled?: boolean
  className?: string
}

/**
 * NumberStepper — a compact − / value / + control for small whole numbers (seats, quantities). The value
 * is shown as read-only output; changes go through the two buttons, which clamp to `min`/`max` and disable
 * at the limits. Figma "Field · Seats" (2164:13836): 132×40 box, 28px square buttons on a muted tile.
 */
export function NumberStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  step = 1,
  label,
  disabled = false,
  className,
}: Readonly<NumberStepperProps>) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const btn =
    'flex size-7 items-center justify-center rounded-[6px] bg-kbd-bg text-text transition-colors hover:bg-action-ghost-hover disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus'
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'flex h-10 w-[132px] items-center justify-between rounded-input border border-border bg-panel px-1.5',
        className,
      )}
    >
      <button
        type="button"
        className={btn}
        aria-label={`Decrease ${label.toLowerCase()}`}
        disabled={disabled || value <= min}
        onClick={() => onChange(clamp(value - step))}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <output aria-live="polite" className="text-[15px] leading-5 tracking-[-0.4%] text-text">
        {value}
      </output>
      <button
        type="button"
        className={btn}
        aria-label={`Increase ${label.toLowerCase()}`}
        disabled={disabled || value >= max}
        onClick={() => onChange(clamp(value + step))}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
