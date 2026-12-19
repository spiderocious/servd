import { cn } from '@servd/core'
import { TrendingUp } from '@icons'

export interface BestSellerCardProps {
  /** 1-based rank badge (optional). */
  rank?: number
  itemName: string
  category: string
  /** Pre-formatted gross revenue string. */
  gross: string
  orderCount: number
  className?: string
}

/**
 * BestSellerCard — a ranked row for the "best sellers" report: rank badge, item + category, and a
 * trailing gross + order count. Ported from the old frontend `ui/components/best-seller-card.tsx`;
 * same design + behavior, Tailwind in v4 shorthand.
 */
export function BestSellerCard({
  rank,
  itemName,
  category,
  gross,
  orderCount,
  className,
}: Readonly<BestSellerCardProps>) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-card border border-border bg-panel p-4',
        className,
      )}
    >
      {rank !== undefined ? (
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-page text-xs font-semibold text-text-muted">
          {rank}
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold leading-5 text-text">{itemName}</p>
        <p className="text-[13px] leading-[18px] text-text-muted">{category}</p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-[15px] font-semibold leading-5 text-text">{gross}</p>
        <p className="flex items-center justify-end gap-0.5 text-[13px] leading-[18px] text-text-muted">
          <TrendingUp size={12} />
          {orderCount} orders
        </p>
      </div>
    </div>
  )
}
