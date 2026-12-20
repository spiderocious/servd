import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { MenuGroup } from '../../menu-group/types/menu'
import type {
  ItemSalesView,
  PrepTimeView,
  ReportRange,
  SalesPoint,
  SummaryComparison,
  SummaryView,
} from '../types/dashboard'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const dashboardKeys = {
  summary: (range: ReportRange) => ['owner', 'reports', 'summary', range] as const,
  compare: (range: ReportRange) => ['owner', 'reports', 'summary', 'compare', range] as const,
  sales: (range: ReportRange) => ['owner', 'reports', 'sales', range] as const,
  salesItems: (range: ReportRange) => ['owner', 'reports', 'sales', 'items', range] as const,
  prepTime: (range: ReportRange) => ['owner', 'reports', 'prep-time', range] as const,
  groups: () => ['owner', 'menu-groups'] as const,
  tables: () => ['owner', 'tables'] as const,
  staff: () => ['owner', 'staff'] as const,
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

/** Report figures are live-ish → a short stale window (0 would refetch on every mount). Reports use
 * `range` in the key so switching ranges fetches fresh. */
export function useSummary(range: ReportRange) {
  return useQuery({
    queryKey: dashboardKeys.summary(range),
    queryFn: () => apiClient.get<SummaryView>(`${EP.OWNER_REPORTS_SUMMARY}?range=${range}`),
    staleTime: 60 * 1000,
  })
}

/** The summary plus its previous-period deltas — powers the stat cards' trend rows. */
export function useSummaryCompare(range: ReportRange) {
  return useQuery({
    queryKey: dashboardKeys.compare(range),
    queryFn: () =>
      apiClient.get<SummaryComparison>(`${EP.OWNER_REPORTS_SUMMARY_COMPARE}?range=${range}`),
    staleTime: 60 * 1000,
  })
}

export function useSales(range: ReportRange) {
  return useQuery({
    queryKey: dashboardKeys.sales(range),
    queryFn: () => apiClient.get<SalesPoint[]>(`${EP.OWNER_REPORTS_SALES}?range=${range}`),
    staleTime: 60 * 1000,
  })
}

/** Per-item sales for the window. We only need the `top`/`lowest` tiles, so cap the list with
 * `?top=1` — the backend still computes top/lowest from the full ranking. */
export function useSalesItems(range: ReportRange) {
  return useQuery({
    queryKey: dashboardKeys.salesItems(range),
    queryFn: () =>
      apiClient.get<ItemSalesView>(`${EP.OWNER_REPORTS_SALES_ITEMS}?range=${range}&top=1`),
    staleTime: 60 * 1000,
  })
}

/** Average kitchen prep time for the window. `readyTickets === 0` means no completed tickets yet, so
 * the caller renders an honest "—" instead of a fabricated figure. */
export function usePrepTime(range: ReportRange) {
  return useQuery({
    queryKey: dashboardKeys.prepTime(range),
    queryFn: () => apiClient.get<PrepTimeView>(`${EP.OWNER_REPORTS_PREP_TIME}?range=${range}`),
    staleTime: 60 * 1000,
  })
}

/** Setup-checklist existence signals. These lists are also fetched by their own screens; shared keys
 * keep one cache entry each. Only the counts matter here, so a longer stale window is fine. */
export function useHasMenu() {
  const q = useQuery({
    queryKey: dashboardKeys.groups(),
    queryFn: () => apiClient.get<MenuGroup[]>(EP.OWNER_MENU_GROUPS),
    staleTime: 2 * 60 * 1000,
  })
  return { ...q, has: (q.data ?? []).length > 0 }
}

export function useHasTables() {
  const q = useQuery({
    queryKey: dashboardKeys.tables(),
    queryFn: () => apiClient.get<unknown[]>(EP.OWNER_TABLES),
    staleTime: 2 * 60 * 1000,
  })
  return { ...q, has: (q.data ?? []).length > 0 }
}

export function useHasStaff() {
  const q = useQuery({
    queryKey: dashboardKeys.staff(),
    queryFn: () => apiClient.get<unknown[]>(EP.OWNER_STAFF),
    staleTime: 2 * 60 * 1000,
  })
  return { ...q, has: (q.data ?? []).length > 0 }
}
