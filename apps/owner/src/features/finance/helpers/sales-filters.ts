/** The applied sales-history filters (Finance › Sales history › Filters). Empty = no filtering. */
export interface SalesFilters {
  /** paid | unpaid | partial | refunded | cancelled */
  states: string[]
  /** today | yesterday | 7d | 30d — null = no date filter. */
  date: string | null
  /** Naira, as typed ('' = no bound). */
  amountMin: string
  amountMax: string
  tables: string[]
  items: string[]
}

export const NO_FILTERS: SalesFilters = { states: [], date: null, amountMin: '', amountMax: '', tables: [], items: [] }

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
]

/** How many facets (Date, Status, Amount, Tables, Menu items) have a value — the Filters button's count. */
export function activeFilterCount(f: SalesFilters): number {
  return (
    (f.date ? 1 : 0) +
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

/** The query string the archive endpoint takes (`?state=…&from=…&amountMin=…`), amounts in kobo. */
export function salesFilterParams(f: SalesFilters, now: Date = new Date()): URLSearchParams {
  const p = new URLSearchParams()
  f.states.forEach((s) => p.append('state', s))
  if (f.date) {
    const today = startOfDay(now)
    const dayMs = 86_400_000
    if (f.date === 'today') p.set('from', today.toISOString())
    if (f.date === 'yesterday') {
      p.set('from', new Date(today.getTime() - dayMs).toISOString())
      p.set('to', new Date(today.getTime() - 1).toISOString())
    }
    if (f.date === '7d') p.set('from', new Date(today.getTime() - 6 * dayMs).toISOString())
    if (f.date === '30d') p.set('from', new Date(today.getTime() - 29 * dayMs).toISOString())
  }
  const toKobo = (v: string) => Math.round(Number(v.replace(/[^\d.]/g, '')) * 100)
  if (f.amountMin !== '' && Number.isFinite(toKobo(f.amountMin))) p.set('amountMin', String(toKobo(f.amountMin)))
  if (f.amountMax !== '' && Number.isFinite(toKobo(f.amountMax))) p.set('amountMax', String(toKobo(f.amountMax)))
  f.tables.forEach((t) => p.append('table', t))
  f.items.forEach((i) => p.append('item', i))
  return p
}
