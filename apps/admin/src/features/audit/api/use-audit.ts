import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { EP_ADMIN } from '../../../api/endpoints'
import type { AuditView } from '../../../api/types'

export interface AuditQuery {
  businessId: string
  action: string
  limit: number
}

export const auditKeys = {
  list: (q: AuditQuery) => ['admin', 'audit', q] as const,
}

/** The audit log — a limited (not paginated) list, optionally filtered by business + action. */
export function useAudit(q: AuditQuery) {
  return useQuery({
    queryKey: auditKeys.list(q),
    queryFn: () => {
      const params = new URLSearchParams()
      if (q.businessId) params.set('businessId', q.businessId)
      if (q.action) params.set('action', q.action)
      params.set('limit', String(q.limit))
      return apiClient.get<AuditView[]>(`${EP_ADMIN.AUDIT}?${params.toString()}`)
    },
    staleTime: 60 * 1000,
  })
}
