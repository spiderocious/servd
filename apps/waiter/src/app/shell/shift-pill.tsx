import { Badge } from '@servd/ui'
import type { ShiftStatus } from '../../data/types'

const PILL: Record<ShiftStatus, { label: string; variant: 'default' | 'positive' | 'warning' }> = {
  scheduled: { label: 'Scheduled', variant: 'default' },
  on: { label: 'On shift', variant: 'positive' },
  break: { label: 'On break', variant: 'warning' },
  off: { label: 'Off shift', variant: 'default' },
}

/** The shift status chip in the waiter header. Maps the shift state to a token Badge variant.
 * Ported from the old `waiter-shell.tsx` ShiftPill (dot + label → Badge with a status dot). */
export function ShiftPill({ status }: Readonly<{ status: ShiftStatus }>) {
  const p = PILL[status]
  return (
    <Badge variant={p.variant} size="md">
      {p.label}
    </Badge>
  )
}
