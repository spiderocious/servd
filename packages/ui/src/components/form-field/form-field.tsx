import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface FormFieldProps {
  /** The field label. */
  label: string
  /** The id of the control this labels; also derives the hint/error element ids. */
  htmlFor?: string
  /** Inline error message — shown in place of the hint, with `role="alert"`. */
  error?: string
  /** Helper text shown under the control when there's no error. */
  hint?: string
  /** Appends a required asterisk to the label. */
  required?: boolean
  className?: string
  /** A trailing action on the label row (e.g. a "Withdraw all" link), right-aligned. */
  labelAction?: ReactNode
  /** The control (Input/Select/Textarea/…). */
  children: ReactNode
}

/**
 * FormField — the label + control + hint/error wrapper for a form row. Ported from the old frontend
 * `ui/components/form-field.tsx`; same design + behavior. The control goes in as `children`; the
 * field shows `hint` when valid and `error` (with `role="alert"`) when invalid. Inline errors over
 * toasts — this is where a field's validation message belongs.
 */
export function FormField({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  labelAction,
  children,
}: Readonly<FormFieldProps>) {
  const errorId = htmlFor ? `${htmlFor}-error` : undefined
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="text-sm font-medium leading-5 text-text">
          {label}
          {required ? (
            <span className="ml-0.5 text-negative" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {labelAction}
      </div>

      {children}

      {hint && !error ? (
        <p id={hintId} className="text-xs leading-4 text-text-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-xs leading-4 text-negative">
          {error}
        </p>
      ) : null}
    </div>
  )
}
