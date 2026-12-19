import { cn } from '@servd/core'

export interface DividerProps {
  /** Orientation. Default `horizontal`. */
  orientation?: 'horizontal' | 'vertical'
  /** Optional centered label (horizontal only), e.g. "OR". */
  label?: string
  className?: string
}

/**
 * Divider — a 1px rule. Horizontal (full-width) or vertical (full-height); an optional centered label
 * splits a horizontal rule (e.g. "OR" between auth methods). The smallest gap from the ledger
 * (menu-group and many others) — a token-only primitive so screens stop hand-rolling `h-px bg-border`.
 */
export function Divider({ orientation = 'horizontal', label, className }: Readonly<DividerProps>) {
  if (orientation === 'vertical') {
    return <span role="separator" aria-orientation="vertical" className={cn('inline-block w-px self-stretch bg-border', className)} />
  }
  if (label) {
    return (
      <div className={cn('flex items-center gap-[12px]', className)} role="separator" aria-label={label}>
        <span className="h-px flex-1 bg-border" />
        <span className="text-[13px] leading-[18px] text-text-muted">{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    )
  }
  return <hr className={cn('h-px w-full border-0 bg-border', className)} />
}
