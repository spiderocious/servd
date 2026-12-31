import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  CustomerHeader,
  CustomerList,
  CustomerOrders,
  CustomerUsual,
  NoteRow,
  OrderFilter,
  StaffNoteRow,
} from '../types/customers'
import { emptyOrderFilter } from '../types/customers'

/** Query keys — exported for explicit invalidation (e.g. after deleting a customer). */
export const customerKeys = {
  all: ['owner', 'customers'] as const,
  list: (search: string, page: number) => ['owner', 'customers', 'list', search, page] as const,
  detail: (phone: string) => ['owner', 'customers', phone] as const,
  orders: (phone: string, page: number, filter: OrderFilter) =>
    ['owner', 'customers', phone, 'orders', page, filter] as const,
  usual: (phone: string) => ['owner', 'customers', phone, 'usual'] as const,
  notes: (phone: string) => ['owner', 'customers', phone, 'notes'] as const,
  staffNotes: (phone: string) => ['owner', 'customers', phone, 'staff-notes'] as const,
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

/** One customer's paged order history, under an optional filter (the "Filter orders" sheet). */
export function useCustomerOrders(phone: string, page: number, filter?: OrderFilter) {
  const f = filter ?? emptyOrderFilter
  return useQuery({
    queryKey: customerKeys.orders(phone, page, f),
    queryFn: () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '25' })
      if (f.search) params.set('search', f.search)
      if (f.from) params.set('from', f.from)
      if (f.to) params.set('to', f.to)
      if (f.tableId) params.set('tableId', f.tableId)
      if (f.paymentState) params.set('paymentState', f.paymentState)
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

/** The sidebar "Staff notes" thread for a customer (team notes, newest first). */
export function useCustomerStaffNotes(phone: string) {
  return useQuery({
    queryKey: customerKeys.staffNotes(phone),
    queryFn: () => apiClient.get<StaffNoteRow[]>(EP.OWNER_CUSTOMER_STAFF_NOTES(phone)),
    enabled: phone.length > 0,
  })
}

/** Add a staff note to a customer's thread; invalidates the thread so the new note appears. */
export function useAddStaffNote(phone: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: string) =>
      apiClient.post<StaffNoteRow>(EP.OWNER_CUSTOMER_STAFF_NOTES(phone), { body }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: customerKeys.staffNotes(phone) })
    },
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
