import { cn } from '@servd/core'
import { TrendingUp, TrendingDown } from '@icons'
import type { HTMLAttributes, ReactNode } from 'react'
import { Skeleton } from '../skeleton'

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: string
  /** Delta text, e.g. "+12%". Ignored when `deltaSlot` is given. */
  delta?: string
  /** Colors the delta icon; `up` positive, `down` negative, `neutral` no icon. */
  deltaDirection?: 'up' | 'down' | 'neutral'
  /**
   * A custom delta node (e.g. a `<DeltaChip/>`) rendered in place of the built-in `delta` text + icon.
   * Lets reports put a DeltaChip in the card while simple callers keep using `delta`/`deltaDirection`.
   */
  deltaSlot?: ReactNode
  /** Emphasizes the card with a strong border (e.g. the focused KPI). */
  selected?: boolean
  /** A secondary line below the delta. */
  meta?: string
  /** Renders a shape-matched skeleton (same card shell + padding, so no layout jump) in place of the
   * label/value/meta while the KPI is loading. Pair with `QueryState`'s `skeleton` slot. */
  loading?: boolean
}

/**
 * StatCard — a KPI tile: label, a large value, an optional delta (colored trend icon + text) and a
 * meta line. Ported from the old frontend `ui/components/stat-card.tsx`; same design + behavior, the
 * exact Figma geometry preserved (`pt-[20px] pb-[22px] px-[24px]`, value `text-[30px]/leading-[38px]`,
 * the negative `tracking-*`). Token colors → shorthands.
 *
 * Shared contract only. The owner **reports** screens use a richer stat card (a DeltaChip pill + help
 * icon + "vs prev. period" label + `sub`, at a smaller `p-[16px]`/`text-[22px]` scale, in
 * `owner/screen/parts/report-ui.tsx`); that richer variant is deferred to the screen port per the
 * user's cards-milestone decision (separate components, not a shared expand) — Agent 2 keeps it local.
 */
export function StatCard({
  label,
  value,
  delta,
  deltaDirection = 'neutral',
  deltaSlot,
  selected = false,
  meta,
  loading = false,
  className,
  ...rest
}: Readonly<StatCardProps>) {
  const shell = cn(
    'flex flex-col items-start gap-[10px] rounded-[12px] bg-panel px-[24px] pt-[20px] pb-[22px]',
    selected ? 'border-2 border-text' : 'border border-border',
    className,
  )

  if (loading) {
    // Same shell + padding as the real card so the tile doesn't resize when the value lands; skeleton
    // lines sized to the label (short), the large value (tall), and the meta line.
    return (
      <div className={shell} aria-busy="true" {...rest}>
        <Skeleton height={12} width="55%" />
        <Skeleton height={30} width="70%" />
        <Skeleton height={14} width="40%" />
      </div>
    )
  }

  return (
    <div
      className={shell}
      {...rest}
    >
      <span className="whitespace-nowrap text-[15px] font-normal leading-5 tracking-[-0.06px] text-text-muted">
        {label}
      </span>

      <span className="w-full overflow-hidden text-ellipsis whitespace-nowrap text-[30px] font-medium leading-[38px] tracking-[-0.6px] text-text">
        {value}
      </span>

      {deltaSlot ? (
        <div className="flex items-center gap-[6px]">{deltaSlot}</div>
      ) : delta ? (
        <div className="flex items-center gap-[6px]">
          {deltaDirection === 'up' ? (
            <TrendingUp size={16} className="shrink-0 text-positive" aria-hidden="true" />
          ) : null}
          {deltaDirection === 'down' ? (
            <TrendingDown size={16} className="shrink-0 text-negative" aria-hidden="true" />
          ) : null}
          <span className="whitespace-nowrap text-sm font-normal leading-5 tracking-[-0.056px] text-text">
            {delta}
          </span>
        </div>
      ) : null}

      {meta ? (
        <span className="text-sm font-normal leading-5 tracking-[-0.056px] text-text-muted">
          {meta}
        </span>
      ) : null}
    </div>
  )
}
