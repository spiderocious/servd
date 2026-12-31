import { cn } from '@servd/core'
import { Skeleton } from '../skeleton'
import type { HTMLAttributes } from 'react'

export interface MetricTileProps extends HTMLAttributes<HTMLDivElement> {
  /** The metric label, e.g. "Visits". */
  label: string
  /** The formatted value, e.g. "6" or "₦48,500". */
  value: string
  /** Renders a shape-matched skeleton inside the same shell (same `p-[20px]` + border, no layout
   * jump) in place of the label/value while the metric loads. Pair with `QueryState`'s `skeleton`. */
  loading?: boolean
}

/**
 * MetricTile — the plain label-over-value tile used on the Customer detail header (Figma 6329:117959):
 * `p-[20px]`, a 24px value, a 14px muted label, `gap-[6px]`, a 12px-radius panel with a hairline
 * border. No delta, help icon or meta — deliberately simpler and smaller than both `StatCard` (the
 * 30px dashboard KPI) and `MetricCard` (the 22px Finance tile with a delta pill). Per the
 * design-system shared-vs-separate rule, this distinct geometry is its own component rather than an
 * overload of either.
 */
export function MetricTile({ label, value, loading = false, className, ...rest }: Readonly<MetricTileProps>) {
  const shell = cn(
    'flex min-w-0 flex-col items-start gap-[6px] rounded-[12px] border border-border bg-panel p-[20px]',
    className,
  )

  if (loading) {
    return (
      <div className={shell} aria-busy="true" {...rest}>
        <Skeleton height={14} width="55%" />
        <Skeleton height={24} width="70%" />
      </div>
    )
  }

  return (
    <div className={shell} {...rest}>
      <span className="w-full break-words text-[14px] font-normal leading-[20px] tracking-[-0.004em] text-text-muted">
        {label}
      </span>
      <span className="w-full break-words text-[24px] font-normal leading-[32px] tracking-[-0.004em] text-text">
        {value}
      </span>
    </div>
  )
}
