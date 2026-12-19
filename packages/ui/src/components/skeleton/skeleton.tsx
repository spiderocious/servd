import { cn } from '@servd/core'
import type { CSSProperties, HTMLAttributes } from 'react'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Explicit height (CSS length or px number). */
  height?: string | number
  /** Explicit width (CSS length or px number). */
  width?: string | number
  /** Corner rounding. `md` = card radius, `full` = pill/circle. */
  rounded?: 'sm' | 'md' | 'full'
}

/**
 * Skeleton — a pulsing placeholder for content that's loading. Ported from the old frontend
 * `ui/components/skeleton.tsx`; same design + behavior. Size comes via `height`/`width` (runtime
 * values, so inline style) and `rounded` picks the corner. Prefer it over `Spinner` for lists/cards
 * where you can show the shape of what's coming.
 */
export function Skeleton({
  height,
  width,
  rounded = 'sm',
  className,
  style,
  ...rest
}: Readonly<SkeletonProps>) {
  const sizeStyle: CSSProperties = { ...(height !== undefined && { height }), ...(width !== undefined && { width }), ...style }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse bg-border',
        rounded === 'sm' && 'rounded',
        rounded === 'md' && 'rounded-card',
        rounded === 'full' && 'rounded-full',
        className,
      )}
      style={sizeStyle}
      {...rest}
    />
  )
}
