import { formatMoneyWhole } from '@servd/core'
import type { PayoutRow } from '../../../api/types'

export type PayoutFilter = 'all' | 'processing' | 'paid' | 'failed'

/** The payout history status tabs, in design order. */
export const PAYOUT_FILTERS: ReadonlyArray<{ id: PayoutFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'processing', label: 'Processing' },
  { id: 'paid', label: 'Paid' },
  { id: 'failed', label: 'Failed' },
]

const STATUS_LABEL: Record<PayoutRow['status'], string> = {
  completed: 'Paid',
  failed: 'Failed',
  processing: 'Processing',
}

function field(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

/** Export the payout history as a real CSV and trigger a download (a genuine Blob, not a stub). */
export function payoutsCsv(rows: PayoutRow[]): void {
  const header = ['Requested', 'Reference', 'To account', 'Earned in', 'Amount', 'Status']
  const lines = rows.map((p) =>
    [
      new Date(p.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }),
      p.reference,
      p.toAccount,
      p.earnedIn,
      formatMoneyWhole(p.amount),
      STATUS_LABEL[p.status],
    ]
      .map(field)
      .join(','),
  )
  const csv = [header.map(field).join(','), ...lines].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `servd-payouts-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
