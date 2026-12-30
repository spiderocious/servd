import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@servd/core'

export interface SummaryRow {
  label: string
  value: ReactNode
}

export interface SummaryListProps extends Omit<HTMLAttributes<HTMLDListElement>, 'children'> {
  rows: ReadonlyArray<SummaryRow>
}

/**
 * SummaryList — a grey rounded box of label/value rows, hairline-separated ("To · GTBank •••• 4821",
 * "Available now · ₦1,284,650"). Presentational; values are right-aligned.
 */
export function SummaryList({ rows, className, ...rest }: Readonly<SummaryListProps>) {
  return (
    <dl className={cn('m-0 flex flex-col rounded-input bg-page px-[16px]', className)} {...rest}>
      {rows.map((r, i) => (
        <div key={r.label} className={cn('flex items-center justify-between gap-[16px] py-[12px] text-[13px] leading-[18px]', i > 0 && 'border-t border-border')}>
          <dt className="text-text-muted">{r.label}</dt>
          <dd className="m-0 text-right text-text">{r.value}</dd>
        </div>
      ))}
    </dl>
  )
}
