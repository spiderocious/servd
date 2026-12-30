import { cn } from '@servd/core'
import type { HTMLAttributes } from 'react'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'positive' | 'warning' | 'negative' | 'info' | 'brand'
  size?: 'sm' | 'md'
  /** A small leading status dot in the variant's colour (e.g. "● Verified"). */
  dot?: boolean
}

/**
 * Badge — a small status/label pill. Ported from the old frontend `ui/components/badge.tsx`; same
 * design + behavior, status colors rewritten to v4 shorthand (`bg-positive-bg text-positive
 * border-positive-border`). Pixel-precise type sizes kept exact to match the original.
 */
export function Badge({
  variant = 'default',
  size = 'md',
  dot = false,
  className,
  children,
  ...rest
}: Readonly<BadgeProps>) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-pill font-medium',
        size === 'md' && 'px-2.5 py-[3px] text-[12px] leading-[16px]',
        size === 'sm' && 'px-2 py-[2px] text-[11px] leading-[14px]',
        variant === 'default' && 'border border-border bg-page text-text-muted',
        variant === 'positive' && 'border border-positive-border bg-positive-bg text-positive',
        variant === 'warning' && 'border border-warning-border bg-warning-bg text-warning',
        variant === 'negative' && 'border border-negative-border bg-negative-bg text-negative',
        variant === 'info' && 'border border-info-border bg-info-bg text-info',
        variant === 'brand' && 'border border-brand-muted bg-brand-muted text-brand',
        className,
      )}
      {...rest}
    >
      {dot ? <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
