import { cn } from '@servd/core'
import { ChevronDown } from '@icons'
import type { SelectHTMLAttributes } from 'react'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Inline error — sets the negative border/ring and aria wiring. */
  error?: string
  /** A disabled first option shown when nothing is selected. */
  placeholder?: string
}

/**
 * Select — the native `<select>`, restyled to match the system (custom chevron, no native arrow).
 * Ported from the old frontend `ui/primitives/select.tsx`; same design + behavior, Tailwind in v4
 * shorthand. Pass `<option>`s as children; `placeholder` renders a leading disabled option.
 */
export function Select({
  error,
  placeholder,
  className,
  id,
  children,
  ...rest
}: Readonly<SelectProps>) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error && id ? `${id}-error` : undefined}
        className={cn(
          'h-10 w-full appearance-none rounded-input bg-panel pl-3 pr-9',
          'border border-border text-text',
          'text-sm leading-5 outline-none transition-colors',
          'focus:border-border-focus focus:ring-1 focus:ring-border-focus',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-negative focus:border-negative focus:ring-negative',
          className,
        )}
        {...rest}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {children}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
        aria-hidden="true"
      />
    </div>
  )
}
