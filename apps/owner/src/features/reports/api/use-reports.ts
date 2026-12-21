import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  CallRequest,
  ItemSalesView,
  OrdersReport,
  PaymentItem,
  PaymentSlice,
  PrepTimeView,
  ReportRange,
  SalesPoint,
  SummaryComparison,
  SummaryView,
  WaiterCallsBreakdown,
  WaiterCallsView,
} from '../types/reports'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const reportKeys = {
  summary: (range: ReportRange) => ['owner', 'reports', 'summary', range] as const,
  summaryCompare: (range: ReportRange) => ['owner', 'reports', 'summary', 'compare', range] as const,
  sales: (range: ReportRange) => ['owner', 'reports', 'sales', range] as const,
  salesItems: (range: ReportRange, top: number) =>
    ['owner', 'reports', 'sales', 'items', range, top] as const,
  prepTime: (range: ReportRange) => ['owner', 'reports', 'prep-time', range] as const,
  orders: (range: ReportRange) => ['owner', 'reports', 'orders', range] as const,
  paymentItems: (range: ReportRange) => ['owner', 'reports', 'payments', 'items', range] as const,
  payments: (range: ReportRange) => ['owner', 'reports', 'payments', range] as const,
  waiterCalls: (range: ReportRange) => ['owner', 'reports', 'waiter-calls', range] as const,
  waiterCallsBreakdown: (range: ReportRange) =>
    ['owner', 'reports', 'waiter-calls', 'breakdown', range] as const,
  waiterCallsRequests: (range: ReportRange) =>
    ['owner', 'reports', 'waiter-calls', 'requests', range] as const,
}

/* Reports are live-ish roll-ups → a 60s stale window (0 would refetch on every mount); `range` in
 * each key means switching the window fetches fresh. */
const STALE = 60 * 1000

/* ── Summary ─────────────────────────────────────────────────────────────────────────────────── */

export function useSummary(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.summary(range),
    queryFn: () => apiClient.get<SummaryView>(`${EP.OWNER_REPORTS_SUMMARY}?range=${range}`),
    staleTime: STALE,
  })
}

export function useSummaryCompare(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.summaryCompare(range),
    queryFn: () =>
      apiClient.get<SummaryComparison>(`${EP.OWNER_REPORTS_SUMMARY_COMPARE}?range=${range}`),
    staleTime: STALE,
  })
}

/* ── Sales ───────────────────────────────────────────────────────────────────────────────────── */

export function useSales(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.sales(range),
    queryFn: () => apiClient.get<SalesPoint[]>(`${EP.OWNER_REPORTS_SALES}?range=${range}`),
    staleTime: STALE,
  })
}

export function useSalesItems(range: ReportRange, top = 5) {
  return useQuery({
    queryKey: reportKeys.salesItems(range, top),
    queryFn: () =>
      apiClient.get<ItemSalesView>(`${EP.OWNER_REPORTS_SALES_ITEMS}?range=${range}&top=${top}`),
    staleTime: STALE,
  })
}

/** Average kitchen prep time over the window (ready_at − started_at). `readyTickets === 0` means no
 * completed tickets yet, so the Summary card shows an honest "—". */
export function usePrepTime(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.prepTime(range),
    queryFn: () => apiClient.get<PrepTimeView>(`${EP.OWNER_REPORTS_PREP_TIME}?range=${range}`),
    staleTime: STALE,
  })
}

/* ── Orders (sample data — legacy, endpoint not implemented) ─────────────────────────────────── */

export function useOrdersReport(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.orders(range),
    queryFn: () => apiClient.get<OrdersReport>(`${EP.OWNER_REPORTS_ORDERS}?range=${range}`),
    staleTime: STALE,
  })
}

/** #18: the REAL itemized payments history that backs the Sales-by-order report. Bare array of
 * PaymentItem, newest first. */
export function usePaymentItems(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.paymentItems(range),
    queryFn: () =>
      apiClient.get<PaymentItem[]>(`${EP.OWNER_REPORTS_PAYMENTS_ITEMS}?range=${range}`),
    staleTime: STALE,
  })
}

/* ── Payments ────────────────────────────────────────────────────────────────────────────────── */

export function usePayments(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.payments(range),
    queryFn: () => apiClient.get<PaymentSlice[]>(`${EP.OWNER_REPORTS_PAYMENTS}?range=${range}`),
    staleTime: STALE,
  })
}

/* ── Waiter calls ────────────────────────────────────────────────────────────────────────────── */

export function useWaiterCalls(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.waiterCalls(range),
    queryFn: () => apiClient.get<WaiterCallsView>(`${EP.OWNER_REPORTS_WAITER_CALLS}?range=${range}`),
    staleTime: STALE,
  })
}

export function useWaiterCallsBreakdown(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.waiterCallsBreakdown(range),
    queryFn: () =>
      apiClient.get<WaiterCallsBreakdown>(
        `${EP.OWNER_REPORTS_WAITER_CALLS_BREAKDOWN}?range=${range}`,
      ),
    staleTime: STALE,
  })
}

/** Individual waiter-call records. There is no backend endpoint for this yet (the old
 * `/waiter-calls/requests` route 404s), so we do NOT fire a doomed request — we resolve to an empty
 * list. The screen's "All requests" section then shows its honest empty state. When the backend adds
 * the per-call-record endpoint, swap this body for the real `apiClient.get` call. */
export function useWaiterCallsRequests(range: ReportRange) {
  return useQuery({
    queryKey: reportKeys.waiterCallsRequests(range),
    queryFn: (): Promise<CallRequest[]> => Promise.resolve([]),
    staleTime: STALE,
  })
}
