import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { AuditEvent } from '../parts/audit-events'

interface AuditView {
  id: string
  actorId: string
  actorRole: string
  action: string
  details?: { label?: string; summary?: string; route?: string; ids?: Record<string, string> }
  where?: string
  at: string
}

const DAY = 24 * 60 * 60 * 1000

function timeLabel(d: Date): string {
  return d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s/g, ' ').toLowerCase()
}

/** The restaurant's REAL audit trail (GET /owner/audit), shaped for the Audit log table. People are resolved from the staff list. */
export function useAuditLog(people: ReadonlyMap<string, { name: string; role: string }>) {
  return useQuery({
    queryKey: ['owner', 'audit', 'log', people.size] as const,
    queryFn: async (): Promise<AuditEvent[]> => {
      const rows = (await apiClient.get<AuditView[]>(`${EP.OWNER_AUDIT}?limit=500`)) ?? []
      const startOfToday = new Date().setHours(0, 0, 0, 0)
      return rows.map((e): AuditEvent => {
        const at = new Date(e.at)
        const who = people.get(e.actorId)
        const ids = e.details?.ids ?? {}
        const idText = Object.values(ids).map((v) => String(v).slice(0, 8)).join(' · ')
        return {
          id: e.id,
          day: Math.max(0, Math.round((startOfToday - new Date(at).setHours(0, 0, 0, 0)) / DAY)),
          time: timeLabel(at),
          person: who?.name ?? (e.actorId === 'system' ? 'Servd' : 'Unknown person'),
          role: who?.role ?? e.actorRole ?? '',
          action: e.details?.label ?? e.action,
          details: idText || e.details?.summary || '',
          where: e.where ? e.where[0]!.toUpperCase() + e.where.slice(1) : 'Web',
        }
      })
    },
    staleTime: 15 * 1000,
  })
}
