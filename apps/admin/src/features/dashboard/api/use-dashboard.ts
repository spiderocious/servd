import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { EP_ADMIN } from '../../../api/endpoints'
import type { DashboardView } from '../../../api/types'

export const dashboardKeys = {
  ops: () => ['admin', 'ops', 'dashboard'] as const,
}

/** The platform ops dashboard counts. Live-ish → a short stale window. */
export function useOpsDashboard() {
  return useQuery({
    queryKey: dashboardKeys.ops(),
    queryFn: () => apiClient.get<DashboardView>(EP_ADMIN.OPS_DASHBOARD),
    staleTime: 60 * 1000,
  })
}
