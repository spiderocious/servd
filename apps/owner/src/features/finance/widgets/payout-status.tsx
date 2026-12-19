import { Badge } from '@servd/ui'
import type { BadgeProps } from '@servd/ui'
import type { PayoutStatus } from '../types/payout'

const STATUS: Record<PayoutStatus, { variant: BadgeProps['variant']; label: string }> = {
  requested: { variant: 'default', label: 'Awaiting approval' },
  approved: { variant: 'info', label: 'Approved' },
  processing: { variant: 'info', label: 'Processing' },
  completed: { variant: 'positive', label: 'Completed' },
  failed: { variant: 'negative', label: 'Failed' },
  rejected: { variant: 'negative', label: 'Rejected' },
}

/** A payout's status badge. Shared by the payouts table and the payout drawer. */
export function PayoutStatusBadge({ status }: Readonly<{ status: PayoutStatus }>) {
  const s = STATUS[status] ?? STATUS.requested
  return <Badge variant={s.variant}>{s.label}</Badge>
}
