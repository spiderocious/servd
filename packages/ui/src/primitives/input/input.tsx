import { cn } from '@servd/core'
import type { InputHTMLAttributes, ReactNode } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Inline error — sets the negative border/ring and the aria wiring. */
  error?: string
  /** Element pinned inside the left edge (icon, prefix). Adds left padding. */
  leftElement?: ReactNode
  /** Element pinned inside the right edge (icon, action). Adds right padding. */
  rightElement?: ReactNode
}

/**
 * Input — the single text input. Ported from the old frontend `ui/primitives/input.tsx`; same
 * design + behavior, Tailwind rewritten to v4 shorthand against the theme. Pair it with
 * `FormField` for the label/error layout; `error` here only drives the input's own red state.
 */
export function Input({
  error,
  leftElement,
  rightElement,
  className,
  id,
  ...rest
}: Readonly<InputProps>) {
  return (
    <div className="relative flex items-center">
      {leftElement ? (
        <div className="pointer-events-none absolute left-3 flex items-center text-text-muted">
          {leftElement}
        </div>
      ) : null}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error && id ? `${id}-error` : undefined}
        className={cn(
          'h-10 w-full rounded-input bg-panel px-3',
          'border border-border text-text',
          'text-sm leading-5 placeholder:text-text-muted',
          'outline-none transition-colors',
          'focus:border-border-focus focus:ring-1 focus:ring-border-focus',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-negative focus:border-negative focus:ring-negative',
          leftElement && 'pl-10',
          rightElement && 'pr-10',
          className,
        )}
        {...rest}
      />
      {rightElement ? (
        <div className="absolute right-3 flex items-center text-text-muted">{rightElement}</div>
      ) : null}
    </div>
  )
}
