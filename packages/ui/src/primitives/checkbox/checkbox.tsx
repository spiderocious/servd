import { cn } from '@servd/core'
import { Check } from '@icons'
import type { InputHTMLAttributes, ReactNode } from 'react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Optional label rendered beside the box; clicking it toggles the checkbox. */
  label?: ReactNode
  /** Inline error — tints the box border negative. */
  error?: string
}

/**
 * Checkbox — a native checkbox with a custom box + check. Ported from the old frontend
 * `ui/primitives/checkbox.tsx`; same design + behavior, Tailwind in v4 shorthand. The real input
 * is visually hidden (`sr-only`) but drives the box via `peer-*`; the whole label is clickable.
 */
export function Checkbox({ label, error, className, id, ...rest }: Readonly<CheckboxProps>) {
  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5',
        rest.disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="group relative mt-0.5 flex-shrink-0">
        <input
          type="checkbox"
          id={id}
          className="peer sr-only"
          aria-invalid={error ? true : undefined}
          {...rest}
        />
        <span
          className={cn(
            'flex h-4 w-4 items-center justify-center rounded-[4px]',
            'border border-border-strong bg-panel',
            'transition-colors',
            'peer-checked:border-brand peer-checked:bg-brand',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-border-focus peer-focus-visible:ring-offset-1',
            error && 'border-negative',
          )}
        >
          <Check
            size={10}
            className="text-white opacity-0 transition-opacity group-has-checked:opacity-100"
          />
        </span>
      </span>
      {label ? <span className="text-sm leading-5 text-text">{label}</span> : null}
    </label>
  )
}
