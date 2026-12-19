import { cn } from '@servd/core'
import type { TextareaHTMLAttributes } from 'react'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Inline error — sets the negative border/ring and aria wiring. */
  error?: string
}

/**
 * Textarea — the multi-line text input. Ported from the old frontend `ui/primitives/textarea.tsx`;
 * same design + behavior (vertical resize, 80px min height), Tailwind in v4 shorthand. Pair with
 * `FormField` for the label/error layout.
 */
export function Textarea({ error, className, id, ...rest }: Readonly<TextareaProps>) {
  return (
    <textarea
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={error && id ? `${id}-error` : undefined}
      className={cn(
        'w-full rounded-input bg-panel px-3 py-2.5',
        'border border-border text-text',
        'text-sm leading-5 placeholder:text-text-muted',
        'min-h-20 resize-y outline-none transition-colors',
        'focus:border-border-focus focus:ring-1 focus:ring-border-focus',
        'disabled:cursor-not-allowed disabled:opacity-50',
        error && 'border-negative focus:border-negative focus:ring-negative',
        className,
      )}
      {...rest}
    />
  )
}
