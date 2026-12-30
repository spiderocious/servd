import { Badge } from '@servd/ui'
import type { BadgeProps } from '@servd/ui'
import type { PayoutStatus } from '../types/payout'

const STATUS: Record<PayoutStatus, { variant: BadgeProps['variant']; label: string }> = {
  requested: { variant: 'warning', label: 'Awaiting approval' },
  approved: { variant: 'info', label: 'Approved' },
  processing: { variant: 'info', label: 'Processing' },
  completed: { variant: 'positive', label: 'Paid' },
  failed: { variant: 'negative', label: 'Failed' },
  rejected: { variant: 'negative', label: 'Rejected' },
}

/** A payout's status chip (Figma Finance › Payouts: a leading dot, "Paid" for a completed payout). Shared by the
 * payout history table and the payout drawer. */
export function PayoutStatusBadge({ status }: Readonly<{ status: PayoutStatus }>) {
  const s = STATUS[status] ?? STATUS.requested
  return (
    <Badge variant={s.variant} dot>
      {s.label}
    </Badge>
  )
}
