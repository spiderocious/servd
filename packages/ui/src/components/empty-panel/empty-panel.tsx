import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface EmptyPanelProps {
  /** The illustration shown at the top — a 56×56 (or similar) SVG/glyph element. */
  illustration: ReactNode
  /** Headline, e.g. "No customer details yet". */
  title: string
  /** Supporting paragraph. Centered, capped at a readable measure. */
  message: ReactNode
  /** Primary call-to-action (e.g. a "Go to Tables & QR" Button). */
  action?: ReactNode
  /** A quiet footnote below the action, e.g. "You can turn it off again at any time." */
  footnote?: ReactNode
  className?: string
}

/**
 * EmptyPanel — the large, illustrated "there's genuinely nothing here yet, here's how to start" state
 * (Figma F3 Customers 6327:117911). A bordered card on the cool `surface-sunken` fill with a centered
 * illustration, a 20px title, a 15px body capped to a readable measure, an optional CTA, and an optional
 * footnote. Distinct from the compact `EmptyState` used on `QueryState`'s empty arm: this one leads with
 * an illustration and carries a footnote, for a first-run page empty the user is meant to act on.
 *
 * Presentational — the caller supplies the illustration and decides what the CTA does.
 */
export function EmptyPanel({
  illustration,
  title,
  message,
  action,
  footnote,
  className,
}: Readonly<EmptyPanelProps>) {
  return (
    <section
      className={cn(
        'flex flex-col items-center gap-[14px] rounded-[16px] border border-border-cool bg-surface-sunken px-[40px] py-[64px]',
        className,
      )}
    >
      <div className="shrink-0">{illustration}</div>
      <p className="text-[20px] font-normal leading-[20px] tracking-[-0.004em] text-text">{title}</p>
      <p className="max-w-[520px] text-center text-[15px] font-normal leading-[20px] tracking-[-0.004em] text-text-muted">
        {message}
      </p>
      {action}
      {footnote ? (
        <p className="text-[14px] font-normal leading-[20px] tracking-[-0.004em] text-text-muted">
          {footnote}
        </p>
      ) : null}
    </section>
  )
}
