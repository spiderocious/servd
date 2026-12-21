import { cn } from '@servd/core'
import type { ChangeEvent } from 'react'

export interface SliderProps {
  /** Current value (controlled). */
  value: number
  /** Called with the new numeric value as the user drags. */
  onChange: (value: number) => void
  /** Minimum value. Default 0. */
  min?: number
  /** Maximum value. Default 100. */
  max?: number
  /** Step granularity. Default 1. */
  step?: number
  /** Accessible label — read by screen readers (there is no visible label). */
  'aria-label'?: string
  disabled?: boolean
  className?: string
}

/**
 * Slider — a single-thumb range control over a native `<input type="range">`, styled against the
 * theme. The track fills brand up to the thumb (via a CSS gradient driven by the value), with a round
 * brand thumb. Built for the logo cropper's zoom control; a general primitive, usable anywhere a 1-D
 * value needs dragging.
 *
 * Controlled only — the consumer owns `value` and updates it in `onChange`. Keyboard works for free
 * (arrows/Home/End) because it's a real range input; the visual is pure CSS (no JS drag handling).
 */
export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: Readonly<SliderProps>) {
  // Fill the track up to the thumb: brand to the left of the value, border-subtle to the right.
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
      className={cn(
        'servd-slider h-[4px] w-full cursor-pointer appearance-none rounded-pill bg-border-subtle outline-none',
        'focus-visible:ring-2 focus-visible:ring-brand/40',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      style={{
        background: `linear-gradient(to right, var(--color-brand) ${pct}%, var(--color-border-subtle) ${pct}%)`,
      }}
    />
  )
}
