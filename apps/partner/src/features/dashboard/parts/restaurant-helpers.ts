import { formatMoneyWhole } from '@servd/core'
import type { RestaurantRow, RestaurantStatus } from '../../../api/types'

export type StatusFilter = 'all' | RestaurantStatus

/** The restaurant status tabs, in design order. `all` first; the rest track the lifecycle. */
export const STATUS_FILTERS: ReadonlyArray<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'setting-up', label: 'Setting up' },
  { id: 'on-trial', label: 'On trial' },
  { id: 'active', label: 'Active' },
  { id: 'ended', label: 'Ended' },
]

const STATUS_LABEL: Record<RestaurantStatus, string> = {
  'setting-up': 'Setting up',
  'on-trial': 'On trial',
  active: 'Active',
  ended: 'Ended',
}

/** One CSV field, quoted + escaped so commas and quotes in names survive. */
function field(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

/**
 * Export the restaurants table as a real CSV and trigger a download. A genuine Blob, not a stub —
 * the cofounder flagged the earlier "fake" exports.
 */
export function restaurantsCsv(rows: RestaurantRow[]): void {
  const header = ['Joined', 'Reference', 'Restaurant', 'Servd fees', 'Your 20%', 'Status']
  const lines = rows.map((r) =>
    [
      new Date(r.joinedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }),
      r.reference,
      r.name,
      formatMoneyWhole(r.servdFees),
      formatMoneyWhole(r.yourShare),
      STATUS_LABEL[r.status],
    ]
      .map(field)
      .join(','),
  )
  const csv = [header.map(field).join(','), ...lines].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `servd-referrals-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
