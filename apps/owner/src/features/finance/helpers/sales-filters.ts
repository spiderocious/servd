/** The applied sales-history filters (Finance › Sales history › Filters). Empty = no filtering. */
export interface SalesFilters {
  /** paid | unpaid | partial | refunded | cancelled */
  states: string[]
  /** The ONE date range of the page (pill + Filters › Date stay in sync): a preset or a custom from–to. */
  range: DateSelection
  /** Naira, as typed ('' = no bound). */
  amountMin: string
  amountMax: string
  tables: string[]
  items: string[]
}

export interface DateSelection {
  /** today | yesterday | 7d | 30d | 90d | mtd | custom */
  code: string
  /** YYYY-MM-DD, only when code === 'custom'. */
  from: string
  to: string
}

export const DEFAULT_RANGE: DateSelection = { code: '7d', from: '', to: '' }

export const NO_FILTERS: SalesFilters = { states: [], range: DEFAULT_RANGE, amountMin: '', amountMax: '', tables: [], items: [] }

export const STATE_OPTIONS = [
  { value: 'paid', label: 'Paid' },
  { value: 'unpaid', label: 'Pending' },
  { value: 'partial', label: 'Partially refunded' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'cancelled', label: 'Cancelled' },
]

export const DATE_OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: 'mtd', label: 'This month' },
]

/** The pill's presets (a subset of the Date pane's; "Yesterday"/custom live only in the pane). */
export const PILL_OPTIONS = DATE_OPTIONS.filter((o) => o.value !== 'yesterday')

export function rangeLabel(r: DateSelection): string {
  if (r.code === 'custom') return r.from && r.to ? `${r.from} – ${r.to}` : 'Custom range'
  return DATE_OPTIONS.find((o) => o.value === r.code)?.label ?? 'Last 7 days'
}

/** A custom range needs both ends, in order. */
export function isValidCustom(r: DateSelection): boolean {
  return r.code !== 'custom' || (r.from !== '' && r.to !== '' && r.from <= r.to)
}

/** How many facets (Date, Status, Amount, Tables, Menu items) have a value — the Filters button's count. */
export function activeFilterCount(f: SalesFilters): number {
  return (
    (f.range.code !== DEFAULT_RANGE.code ? 1 : 0) +
    (f.states.length > 0 ? 1 : 0) +
    (f.amountMin !== '' || f.amountMax !== '' ? 1 : 0) +
    (f.tables.length > 0 ? 1 : 0) +
    (f.items.length > 0 ? 1 : 0)
  )
}

function startOfDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

/** The [from, to] window of a date selection, as ISO instants (local day boundaries). `to` is null = open end. */
export function rangeWindow(r: DateSelection, now: Date = new Date()): { from: string; to: string | null } {
  const today = startOfDay(now)
  const dayMs = 86_400_000
  const iso = (d: Date) => d.toISOString()
  switch (r.code) {
    case 'today':
      return { from: iso(today), to: null }
    case 'yesterday':
      return { from: iso(new Date(today.getTime() - dayMs)), to: iso(new Date(today.getTime() - 1)) }
    case '30d':
      return { from: iso(new Date(today.getTime() - 29 * dayMs)), to: null }
    case '90d':
      return { from: iso(new Date(today.getTime() - 89 * dayMs)), to: null }
    case 'mtd':
      return { from: iso(new Date(today.getFullYear(), today.getMonth(), 1)), to: null }
    case 'custom': {
      const from = new Date(`${r.from}T00:00:00`)
      const to = new Date(`${r.to}T23:59:59.999`)
      if (!Number.isNaN(from.getTime()) && !Number.isNaN(to.getTime())) return { from: iso(from), to: iso(to) }
      return { from: iso(new Date(today.getTime() - 6 * dayMs)), to: null }
    }
    default: // 7d
      return { from: iso(new Date(today.getTime() - 6 * dayMs)), to: null }
  }
}

/** `from`/`to` query params for any report endpoint (summary, compare, payments). */
export function rangeParams(r: DateSelection, now: Date = new Date()): URLSearchParams {
  const w = rangeWindow(r, now)
  const p = new URLSearchParams({ from: w.from })
  if (w.to) p.set('to', w.to)
  return p
}

/** The query string the archive endpoint takes (`?state=…&from=…&amountMin=…`), amounts in kobo. */
export function salesFilterParams(f: SalesFilters, now: Date = new Date()): URLSearchParams {
  const p = new URLSearchParams()
  f.states.forEach((s) => p.append('state', s))
  rangeParams(f.range, now).forEach((v, k) => p.set(k, v))
  const toKobo = (v: string) => Math.round(Number(v.replace(/[^\d.]/g, '')) * 100)
  if (f.amountMin !== '' && Number.isFinite(toKobo(f.amountMin))) p.set('amountMin', String(toKobo(f.amountMin)))
  if (f.amountMax !== '' && Number.isFinite(toKobo(f.amountMax))) p.set('amountMax', String(toKobo(f.amountMax)))
  f.tables.forEach((t) => p.append('table', t))
  f.items.forEach((i) => p.append('item', i))
  return p
}
