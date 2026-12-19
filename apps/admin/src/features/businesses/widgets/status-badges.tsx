import { Badge } from '@servd/ui'

/** Business lifecycle status → Badge. */
export function BusinessStatusBadge({ status }: { status: string }) {
  const variant = status === 'active' ? 'positive' : status === 'suspended' ? 'negative' : 'default'
  return <Badge variant={variant}>{titleCase(status)}</Badge>
}

/** Subscription status → Badge (trialing/active/past_due/paused/cancelled). */
export function SubscriptionBadge({ status }: { status?: string }) {
  if (!status) return <Badge variant="default">—</Badge>
  const map: Record<string, 'positive' | 'warning' | 'negative' | 'info' | 'default'> = {
    active: 'positive',
    trialing: 'info',
    past_due: 'negative',
    paused: 'warning',
    cancelled: 'default',
  }
  return <Badge variant={map[status] ?? 'default'}>{label(status)}</Badge>
}

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
function label(s: string): string {
  return titleCase(s.replace(/_/g, ' '))
}
