import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  CustomerHeader,
  CustomerList,
  CustomerOrders,
  CustomerUsual,
  NoteRow,
} from '../types/customers'

/** Query keys — exported for explicit invalidation (e.g. after deleting a customer). */
export const customerKeys = {
  all: ['owner', 'customers'] as const,
  list: (search: string, page: number) => ['owner', 'customers', 'list', search, page] as const,
  detail: (phone: string) => ['owner', 'customers', phone] as const,
  orders: (phone: string, page: number) => ['owner', 'customers', phone, 'orders', page] as const,
  usual: (phone: string) => ['owner', 'customers', phone, 'usual'] as const,
  notes: (phone: string) => ['owner', 'customers', phone, 'notes'] as const,
}

/** The paged, searchable Customers list. */
export function useCustomers(search: string, page: number) {
  return useQuery({
    queryKey: customerKeys.list(search, page),
    queryFn: () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '25' })
      if (search) params.set('search', search)
      return apiClient.get<CustomerList>(`${EP.OWNER_CUSTOMERS}?${params.toString()}`)
    },
    staleTime: 30 * 1000,
  })
}

/** One customer's header + stat tiles. */
export function useCustomer(phone: string) {
  return useQuery({
    queryKey: customerKeys.detail(phone),
    queryFn: () => apiClient.get<CustomerHeader>(EP.OWNER_CUSTOMER(phone)),
    enabled: phone.length > 0,
  })
}

/** One customer's paged order history. */
export function useCustomerOrders(phone: string, page: number) {
  return useQuery({
    queryKey: customerKeys.orders(phone, page),
    queryFn: () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '25' })
      return apiClient.get<CustomerOrders>(`${EP.OWNER_CUSTOMER_ORDERS(phone)}?${params.toString()}`)
    },
    enabled: phone.length > 0,
  })
}

/** One customer's "Usually orders" tab (per-dish rollup + summary). */
export function useCustomerUsual(phone: string, enabled: boolean) {
  return useQuery({
    queryKey: customerKeys.usual(phone),
    queryFn: () => apiClient.get<CustomerUsual>(EP.OWNER_CUSTOMER_USUAL(phone)),
    enabled: enabled && phone.length > 0,
  })
}

/** One customer's aggregated kitchen notes. */
export function useCustomerNotes(phone: string, enabled: boolean) {
  return useQuery({
    queryKey: customerKeys.notes(phone),
    queryFn: () => apiClient.get<NoteRow[]>(EP.OWNER_CUSTOMER_NOTES(phone)),
    enabled: enabled && phone.length > 0,
  })
}

/** Delete a customer (strips name + phone from their orders; orders stay anonymised in reports). */
export function useDeleteCustomer() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (phone: string) => apiClient.delete<null>(EP.OWNER_CUSTOMER(phone)),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: customerKeys.all })
    },
  })
}
