import { Badge } from '@servd/ui'

/** Map a code `severity` to a Badge variant. The SV-… registry uses info/warn/error/success. */
export function SeverityBadge({ severity }: { severity: string }) {
  const map: Record<string, 'info' | 'warning' | 'negative' | 'positive' | 'default'> = {
    info: 'info',
    warn: 'warning',
    warning: 'warning',
    error: 'negative',
    success: 'positive',
  }
  return <Badge variant={map[severity] ?? 'default'}>{severity}</Badge>
}
