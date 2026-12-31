import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  ItemSalesView,
  OnboardingView,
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
  onboarding: () => ['owner', 'onboarding'] as const,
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

/** The dashboard setup checklist, derived server-side (GET /owner/onboarding): steps with live
 * `done` (logo → business logo_url set; menu/tables/staff → rows exist), progress, and the dismissed
 * flag. Replaces the old per-list existence probes — the backend owns which steps count and whether
 * each is done, so the FE no longer synthesizes progress from row counts (and the logo step is real,
 * not a hardcoded tick). Short stale window so a just-completed step reflects quickly. */
export function useOnboarding() {
  return useQuery({
    queryKey: dashboardKeys.onboarding(),
    queryFn: () => apiClient.get<OnboardingView>(EP.OWNER_ONBOARDING),
    staleTime: 60 * 1000,
  })
}

/**
 * Persist "the owner has seen the setup card finish" (POST /owner/onboarding/dismiss) and write the
 * server's fresh snapshot (now `dismissed: true`) into the cache, so leaving Home and coming back inside
 * the stale window doesn't resurrect the card. The screen that triggered it keeps showing "You're all
 * set" for the rest of its visit via its own `celebrating` state, so writing the cache is safe.
 */
export function useDismissOnboarding() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post<OnboardingView>(EP.OWNER_ONBOARDING_DISMISS, {}),
    onSuccess: (view) => qc.setQueryData(dashboardKeys.onboarding(), view),
  })
}
