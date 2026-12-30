import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { DEFAULT_RANGE, rangeParams, salesFilterParams, type DateSelection, type SalesFilters } from '../helpers/sales-filters'
import type {
  ArchiveCounts,
  ArchiveView,
  OrderView,
  PaymentSlice,
  PaymentView,
  SummaryComparison,
  SummaryView,
} from '../types/finance'

export const financeKeys = {
  /** Prefix of every archive query (any filter set) — use for invalidation. */
  archiveAll: () => ['owner', 'orders', 'archive'] as const,
  archive: (qs = '') => ['owner', 'orders', 'archive', qs] as const,
  sale: (id: string) => ['staff', 'orders', id] as const,
  salePayments: (id: string) => ['staff', 'orders', id, 'payments'] as const,
  summary: (qs = '') => ['owner', 'reports', 'summary', qs] as const,
  compare: (qs = '') => ['owner', 'reports', 'summary', 'compare', qs] as const,
  methods: (qs = '') => ['owner', 'reports', 'payments', qs] as const,
  counts: (qs = '') => ['owner', 'orders', 'counts', qs] as const,
}

export interface SalesPageArgs {
  filters: SalesFilters
  /** Order number / table search (server-side). */
  search: string
  /** The tab: all | paid | refunded (refunded includes partly refunded). Overrides Filters › Status when not 'all'. */
  tab: 'all' | 'paid' | 'refunded'
  page: number
  pageSize: number
}

/** The tab → state filters the server takes. */
function tabStates(tab: SalesPageArgs['tab'], states: string[]): string[] {
  if (tab === 'paid') return ['paid']
  if (tab === 'refunded') return ['refunded', 'partial']
  return states
}

function archiveQuery(a: Pick<SalesPageArgs, 'filters' | 'search' | 'tab'>, withState: boolean): URLSearchParams {
  const p = salesFilterParams({ ...a.filters, states: withState ? tabStates(a.tab, a.filters.states) : [] })
  if (a.search.trim()) p.set('q', a.search.trim())
  return p
}

/** Every sale matching the filters, for the CSV download: pages of 200 until the end (capped at 5,000 rows). */
export async function fetchAllSales(a: Pick<SalesPageArgs, 'filters' | 'search' | 'tab'>): Promise<ArchiveView['orders']> {
  const out: ArchiveView['orders'] = []
  for (let page = 1; page <= 25; page++) {
    const qs = archiveQuery(a, true)
    qs.set('limit', '200')
    qs.set('page', String(page))
    const res = await apiClient.get<ArchiveView>(`${EP.OWNER_ORDERS}?${qs.toString()}`)
    out.push(...res.orders)
    if (out.length >= (res.total ?? 0) || res.orders.length === 0) break
  }
  return out
}

/** One numbered page of the cross-branch sales archive + the total ("Showing 8 of 412"). */
export function useSalesPage(a: SalesPageArgs) {
  const base = archiveQuery(a, true)
  base.set('limit', String(a.pageSize))
  base.set('page', String(a.page))
  const qs = base.toString()
  return useQuery({
    queryKey: financeKeys.archive(qs),
    queryFn: () => apiClient.get<ArchiveView>(`${EP.OWNER_ORDERS}?${qs}`),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  })
}

/** Tab totals (All · Paid · Refunded) under the same filters + search, ignoring the tab itself. */
export function useSalesCounts(a: Pick<SalesPageArgs, 'filters' | 'search' | 'tab'>) {
  const qs = archiveQuery(a, false).toString()
  return useQuery({
    queryKey: financeKeys.counts(qs),
    queryFn: () => apiClient.get<ArchiveCounts>(`${EP.OWNER_ORDERS}/counts?${qs}`),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  })
}

export function useFinanceSummary(range: DateSelection = DEFAULT_RANGE) {
  const qs = rangeParams(range).toString()
  return useQuery({
    queryKey: financeKeys.summary(qs),
    queryFn: () => apiClient.get<SummaryView>(`${EP.OWNER_REPORTS_SUMMARY}?${qs}`),
    staleTime: 60 * 1000,
  })
}

/** Summary deltas vs the previous period — powers the finance metric cards' "↑ x% vs prev. week". */
export function useFinanceCompare(range: DateSelection = DEFAULT_RANGE) {
  const qs = rangeParams(range).toString()
  return useQuery({
    queryKey: financeKeys.compare(qs),
    queryFn: () => apiClient.get<SummaryComparison>(`${EP.OWNER_REPORTS_SUMMARY_COMPARE}?${qs}`),
    staleTime: 60 * 1000,
  })
}

export function usePaymentMix(range: DateSelection = DEFAULT_RANGE) {
  const qs = rangeParams(range).toString()
  return useQuery({
    queryKey: financeKeys.methods(qs),
    queryFn: () => apiClient.get<PaymentSlice[]>(`${EP.OWNER_REPORTS_PAYMENTS}?${qs}`),
    staleTime: 60 * 1000,
  })
}

/** The full order behind an archive row — fetched when a sale drawer opens (the archive row is
 * header+total only). */
export function useSaleDetail(saleId: string | null) {
  return useQuery({
    queryKey: financeKeys.sale(saleId ?? ''),
    queryFn: () => apiClient.get<OrderView>(EP.STAFF_ORDER(saleId as string)),
    enabled: !!saleId,
    staleTime: 60 * 1000,
  })
}

export function useSalePayments(saleId: string | null) {
  return useQuery({
    queryKey: financeKeys.salePayments(saleId ?? ''),
    queryFn: () => apiClient.get<PaymentView[]>(EP.STAFF_ORDER_PAYMENTS(saleId as string)),
    enabled: !!saleId,
    staleTime: 60 * 1000,
  })
}

/** Refund a payment. High-stakes (moves money), so not optimistic: the server records the refund
 * and the archive + payments re-read. */
export function useRefundPayment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (paymentId: string) =>
      apiClient.post<PaymentView>(
        EP.STAFF_PAYMENT_REFUND,
        { paymentId },
        { idempotencyKey: crypto.randomUUID() },
      ),
    onSuccess: (_data, _vars, _ctx) => {
      qc.invalidateQueries({ queryKey: financeKeys.archiveAll() })
      qc.invalidateQueries({ queryKey: ['staff', 'orders'] })
    },
  })
}
