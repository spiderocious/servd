import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { DashboardView } from '../../../api/types'

export const dashboardKeys = {
  dashboard: ['partner', 'dashboard'] as const,
}

/** The partner's referrals dashboard: tiles, referral link, and the restaurants they brought. */
export function useDashboard() {
  return useQuery({
    queryKey: dashboardKeys.dashboard,
    queryFn: () => apiClient.get<DashboardView>(EP.PARTNER_DASHBOARD),
    staleTime: 30 * 1000,
  })
}
