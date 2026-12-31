import { Badge } from '@servd/ui'
import type { PayoutRow } from '../../../api/types'

const MAP: Record<PayoutRow['status'], { label: string; variant: 'positive' | 'negative' | 'info' }> = {
  completed: { label: 'Paid', variant: 'positive' },
  failed: { label: 'Failed', variant: 'negative' },
  processing: { label: 'Processing', variant: 'info' },
}

/** The status pill for a payout row: a dot Badge whose tone tracks the payout state. */
export function PayoutStatusPill({ status }: { status: PayoutRow['status'] }) {
  const s = MAP[status]
  return (
    <Badge variant={s.variant} dot size="sm">
      {s.label}
    </Badge>
  )
}
