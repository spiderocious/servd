import { cn } from '@servd/core'
import { Check, X } from '@icons'

export interface CompareRow {
  label: string
  starter: boolean
  pro: boolean
  business: boolean
}

export interface ComparePlansTableProps {
  rows: CompareRow[]
  className?: string
}

function Cell({ included }: Readonly<{ included: boolean }>) {
  return (
    <div className="flex h-5 w-full items-center justify-center">
      {included ? (
        <Check size={18} className="text-positive" />
      ) : (
        <X size={16} className="text-text-disabled" />
      )}
    </div>
  )
}

/**
 * ComparePlansTable — the "Compare plans" feature grid: a header row (Starter / Pro / Business) over a
 * row per feature with a ✓/✗ cell per plan. Ported from the old frontend
 * `ui/components/compare-plans-table.tsx`; same design + behavior, Tailwind in v4 shorthand, meemaw
 * `<Repeat>` → `rows.map`. Single component (the private `Cell` is not exported).
 */
export function ComparePlansTable({ rows, className }: Readonly<ComparePlansTableProps>) {
  return (
    <div className={cn('w-full overflow-hidden rounded-[12px] border border-border bg-panel', className)}>
      <div className="flex items-center border-b border-border py-[12px] pl-[20px]">
        <div className="flex-1" />
        <span className="w-[33%] max-w-[210px] text-center text-sm leading-5 tracking-[-0.056px] text-text-muted">Starter</span>
        <span className="w-[33%] max-w-[210px] text-center text-sm leading-5 tracking-[-0.056px] text-text-muted">Pro</span>
        <span className="w-[33%] max-w-[208px] text-center text-sm leading-5 tracking-[-0.056px] text-text-muted">Business</span>
      </div>
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={cn(
            'flex items-center py-[12px] pl-[20px]',
            i < rows.length - 1 && 'border-b border-border',
          )}
        >
          <span className="flex-1 pr-4 text-sm leading-5 tracking-[-0.056px] text-text">{row.label}</span>
          <span className="w-[33%] max-w-[210px]"><Cell included={row.starter} /></span>
          <span className="w-[33%] max-w-[210px]"><Cell included={row.pro} /></span>
          <span className="w-[33%] max-w-[208px]"><Cell included={row.business} /></span>
        </div>
      ))}
    </div>
  )
}
