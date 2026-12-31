import type { OrderFilter } from '../types/customers'

/** The date-range presets the "Filter orders" sheet offers (Figma: "Last 90 days" default). */
export type DateRange = 'all' | '30' | '90' | '365'

/** Turn a preset into the filter's `from`/`to` ISO window. "all" clears both bounds. */
export function dateRangeToFilter(range: string): Pick<OrderFilter, 'from' | 'to'> {
  if (range === 'all') return { from: '', to: '' }
  const days = Number(range)
  if (!Number.isFinite(days) || days <= 0) return { from: '', to: '' }
  const since = new Date(Date.now() - days * 86_400_000)
  return { from: since.toISOString(), to: '' }
}

/** Recover the preset from a filter's `from` bound (best-effort; defaults to "all"). */
export function filterToDateRange(filter: OrderFilter): DateRange {
  if (!filter.from) return 'all'
  const since = new Date(filter.from)
  if (Number.isNaN(since.getTime())) return 'all'
  const days = Math.round((Date.now() - since.getTime()) / 86_400_000)
  if (days <= 31) return '30'
  if (days <= 92) return '90'
  return '365'
}
