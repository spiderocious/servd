import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { TaxComputation, TaxRuleInput, TaxRuleView } from '../types/settings'

export const taxKeys = {
  list: () => ['owner', 'taxes'] as const,
  preview: (subtotalMinor: number, orderType: string) =>
    ['owner', 'taxes', 'preview', subtotalMinor, orderType] as const,
}

export function useTaxes() {
  return useQuery({
    queryKey: taxKeys.list(),
    queryFn: () => apiClient.get<TaxRuleView[]>(EP.OWNER_TAXES),
    staleTime: 2 * 60 * 1000,
  })
}

/** Server-computed example line-up for a sample order, recomputed when the rules change. */
export function useTaxPreview(subtotalMinor: number, orderType: 'dine_in' | 'counter') {
  return useQuery({
    queryKey: taxKeys.preview(subtotalMinor, orderType),
    queryFn: () => apiClient.post<TaxComputation>(EP.OWNER_TAX_PREVIEW, { subtotalMinor, orderType }),
    staleTime: 60 * 1000,
  })
}

export function useSaveTax() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string | null; input: TaxRuleInput }) =>
      id
        ? apiClient.patch<TaxRuleView>(EP.OWNER_TAX(id), input)
        : apiClient.post<TaxRuleView>(EP.OWNER_TAXES, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: taxKeys.list() }),
  })
}

export function useDeleteTax() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete<Record<string, never>>(EP.OWNER_TAX(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: taxKeys.list() }),
  })
}
