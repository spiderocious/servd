import { cn } from '@servd/core'
import { HelpCircle } from '../../icons'
import type { HTMLAttributes } from 'react'

export interface MetricCardProps extends HTMLAttributes<HTMLDivElement> {
  /** The metric label, e.g. "Total sales". */
  label: string
  /** The formatted value, e.g. "₦5,240,250". */
  value: string
  /** A short help string shown as a tooltip on the help icon. Omit to hide the icon. */
  help?: string
  /** Signed trend delta (a pill): e.g. "12.4%". Pair with `deltaDirection`. */
  delta?: string
  /** Colors the delta pill; `up` positive (green), `down` negative (red). Default `up`. */
  deltaDirection?: 'up' | 'down'
  /** The text beside the delta pill, e.g. "vs prev. week". */
  deltaLabel?: string
  /** A secondary caption line below the delta. */
  meta?: string
}

/**
 * MetricCard — the compact KPI tile used on Finance and the Reports screens (Figma 205:51229). Denser
 * than `StatCard`: `p-[16px]`, a 22px value, an optional help icon by the label, a coloured **delta
 * pill** (↑/↓ on a tinted background) with a "vs prev." label, and a meta caption. Kept separate from
 * `StatCard` on purpose (the dashboard KPI is a different, larger tile) — per the design-system
 * shared-vs-separate rule, a richer variant is its own component, not an overload of the shared one.
 */
export function MetricCard({
  label,
  value,
  help,
  delta,
  deltaDirection = 'up',
  deltaLabel,
  meta,
  className,
  ...rest
}: Readonly<MetricCardProps>) {
  const up = deltaDirection === 'up'
  return (
    <div
      className={cn(
        'flex flex-col gap-[6px] rounded-[12px] border border-border bg-panel p-[16px]',
        className,
      )}
      {...rest}
    >
      <div className="flex items-center gap-[6px]">
        <span className="text-[15px] font-normal leading-[20px] tracking-[-0.004em] text-text-muted">
          {label}
        </span>
        {help ? (
          <span className="flex size-[14px] shrink-0 items-center justify-center text-text-muted" title={help}>
            <HelpCircle size={14} aria-label={help} />
          </span>
        ) : null}
      </div>

      <span className="text-[22px] font-medium leading-[30px] tracking-[-0.02em] text-text">
        {value}
      </span>

      {delta ? (
        <div className="flex items-center gap-[6px]">
          <span
            className={cn(
              'flex items-center rounded-pill px-[6px] py-[2px] text-[13px] font-normal leading-[18px] tracking-[-0.002em]',
              up ? 'bg-positive-bg text-positive' : 'bg-negative-bg text-negative',
            )}
          >
            {up ? '↑' : '↓'} {delta}
          </span>
          {deltaLabel ? (
            <span className="text-[13px] font-normal leading-[18px] tracking-[-0.002em] text-text-muted">
              {deltaLabel}
            </span>
          ) : null}
        </div>
      ) : null}

      {meta ? (
        <span className="text-[13px] font-normal leading-[18px] tracking-[-0.002em] text-text-muted">
          {meta}
        </span>
      ) : null}
    </div>
  )
}
