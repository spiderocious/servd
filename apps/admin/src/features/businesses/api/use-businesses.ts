import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'
import type { BusinessDetailView, BusinessPage, SuspendReq } from '../../../api/types'

export interface BusinessesQuery {
  search: string
  status: string
  page: number
  size: number
}

export const businessKeys = {
  list: (q: BusinessesQuery) => ['admin', 'businesses', q] as const,
  detail: (id: string) => ['admin', 'businesses', 'detail', id] as const,
}

/** A page of businesses, filtered by status + search. Lists → a 2-minute stale window. */
export function useBusinesses(q: BusinessesQuery) {
  return useQuery({
    queryKey: businessKeys.list(q),
    queryFn: () => {
      const params = new URLSearchParams()
      if (q.search) params.set('search', q.search)
      if (q.status) params.set('status', q.status)
      params.set('page', String(q.page))
      params.set('size', String(q.size))
      return apiClient.get<BusinessPage>(`${EP_ADMIN.BUSINESSES}?${params.toString()}`)
    },
    staleTime: 2 * 60 * 1000,
  })
}

/** One business's full detail. */
export function useBusiness(id: string | undefined) {
  return useQuery({
    queryKey: businessKeys.detail(id ?? ''),
    queryFn: () => apiClient.get<BusinessDetailView>(EP_ADMIN.BUSINESS(id!)),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  })
}

/** Suspend a business (requires a reason). Invalidates the detail + any list on success. */
export function useSuspendBusiness(id: string) {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: SuspendReq) =>
      apiClient.post<BusinessDetailView>(EP_ADMIN.BUSINESS_SUSPEND(id), req),
    onSuccess: (updated) => {
      qc.setQueryData(businessKeys.detail(id), updated)
      void qc.invalidateQueries({ queryKey: ['admin', 'businesses'] })
      toast('Business suspended', 'success')
    },
    onError: () => toast("Couldn't suspend the business", 'error'),
  })
}

/** Reactivate a suspended business. */
export function useReactivateBusiness(id: string) {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: () => apiClient.post<BusinessDetailView>(EP_ADMIN.BUSINESS_REACTIVATE(id), {}),
    onSuccess: (updated) => {
      qc.setQueryData(businessKeys.detail(id), updated)
      void qc.invalidateQueries({ queryKey: ['admin', 'businesses'] })
      toast('Business reactivated', 'success')
    },
    onError: () => toast("Couldn't reactivate the business", 'error'),
  })
}
