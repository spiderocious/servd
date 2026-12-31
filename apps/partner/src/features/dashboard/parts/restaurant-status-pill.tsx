import { Badge } from '@servd/ui'
import type { RestaurantStatus } from '../../../api/types'

const MAP: Record<RestaurantStatus, { label: string; variant: 'default' | 'warning' | 'positive' | 'info' | 'negative' }> = {
  'setting-up': { label: 'Setting up', variant: 'warning' },
  'on-trial': { label: 'On trial', variant: 'info' },
  active: { label: 'Active', variant: 'positive' },
  ended: { label: 'Ended', variant: 'negative' },
}

/** The status pill for a referred restaurant: a dot Badge whose tone tracks the lifecycle. */
export function RestaurantStatusPill({ status }: { status: RestaurantStatus }) {
  const s = MAP[status]
  return (
    <Badge variant={s.variant} dot size="sm">
      {s.label}
    </Badge>
  )
}
