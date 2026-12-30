import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { NO_FILTERS, salesFilterParams, type SalesFilters } from '../helpers/sales-filters'
import type {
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
  summary: () => ['owner', 'reports', 'summary', '7d'] as const,
  compare: () => ['owner', 'reports', 'summary', 'compare', '7d'] as const,
  methods: () => ['owner', 'reports', 'payments', '7d'] as const,
}

/** The cross-branch sales archive, cursor-paginated. `nextCursor` is '' on the last page. */
export function useSalesArchive(filters: SalesFilters = NO_FILTERS) {
  const base = salesFilterParams(filters)
  const qs = base.toString()
  return useInfiniteQuery({
    queryKey: financeKeys.archive(qs),
    queryFn: ({ pageParam }) => {
      const p = new URLSearchParams(base)
      if (pageParam) p.set('cursor', pageParam)
      const q = p.toString()
      return apiClient.get<ArchiveView>(q ? `${EP.OWNER_ORDERS}?${q}` : EP.OWNER_ORDERS)
    },
    initialPageParam: '',
    getNextPageParam: (last) => (last.nextCursor ? last.nextCursor : undefined),
    staleTime: 60 * 1000,
  })
}

export function useFinanceSummary() {
  return useQuery({
    queryKey: financeKeys.summary(),
    queryFn: () => apiClient.get<SummaryView>(`${EP.OWNER_REPORTS_SUMMARY}?range=7d`),
    staleTime: 60 * 1000,
  })
}

/** Summary deltas vs the previous period — powers the finance metric cards' "↑ x% vs prev. week". */
export function useFinanceCompare() {
  return useQuery({
    queryKey: financeKeys.compare(),
    queryFn: () =>
      apiClient.get<SummaryComparison>(`${EP.OWNER_REPORTS_SUMMARY_COMPARE}?range=7d`),
    staleTime: 60 * 1000,
  })
}

export function usePaymentMix() {
  return useQuery({
    queryKey: financeKeys.methods(),
    queryFn: () => apiClient.get<PaymentSlice[]>(`${EP.OWNER_REPORTS_PAYMENTS}?range=7d`),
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
