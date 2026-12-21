import { cn } from '@servd/core'
import { HelpCircle } from '@icons'
import type { ReactNode } from 'react'

export interface FieldLabelProps {
  /** The label text. */
  children: ReactNode
  /** The control this labels (renders a `<label htmlFor>`); omit when labelling a group/switch. */
  htmlFor?: string
  /** Small muted suffix, e.g. "(optional)". */
  hint?: string
  /** Help text revealed on hover/focus of the (?) glyph and exposed to assistive tech. */
  help?: string
  className?: string
}

/**
 * FieldLabel — a form label with an optional muted suffix ("(optional)") and an optional (?) help glyph.
 * Use where `FormField` doesn't fit: switch rows, groups (colour, frame) and compound controls that have
 * no single input to point a `<label>` at. Figma labels 2164:13820 / 198:50094. The help glyph is a
 * focusable button whose `title` + `aria-label` carry the explanation.
 */
export function FieldLabel({ children, htmlFor, hint, help, className }: Readonly<FieldLabelProps>) {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <Tag
        {...(htmlFor ? { htmlFor } : {})}
        className="text-sm font-medium leading-5 tracking-[-0.4%] text-text"
      >
        {children}
      </Tag>
      {hint ? <span className="text-[13px] leading-[18px] tracking-[-0.2%] text-text-muted">{hint}</span> : null}
      {help ? (
        <button
          type="button"
          title={help}
          aria-label={help}
          className="inline-flex size-4 items-center justify-center rounded-full text-text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          <HelpCircle size={16} aria-hidden="true" />
        </button>
      ) : null}
    </span>
  )
}
