import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP, sseClient, useAuth } from '@servd/api'
import { playChime } from '@servd/ui'

/** Kitchen notification-sound preference (localStorage; defaults on). A new order plays the order tone. */
function kitchenSoundOn(): boolean {
  try {
    return window.localStorage.getItem('servd.kitchen.sound') !== 'off'
  } catch {
    return false
  }
}
import type {
  AvailabilityInput,
  KitchenItemView,
  OrderView,
  StaffTableView,
  StationView,
  TicketView,
} from './types'

/** Minimal shell-header shapes (the owner app owns the full settings types; kitchen only needs names). */
interface NamedView {
  id: string
  name: string
}

const POLL_MS = 10_000

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const kitchenKeys = {
  orders: (branchId: string) => ['kitchen', 'orders', branchId] as const,
  tickets: (branchId: string) => ['kitchen', 'tickets', branchId] as const,
  stations: (branchId: string) => ['kitchen', 'stations', branchId] as const,
  tables: (branchId: string) => ['kitchen', 'tables', branchId] as const,
  items: () => ['kitchen', 'items'] as const,
  business: () => ['kitchen', 'business'] as const,
  branches: () => ['kitchen', 'branches'] as const,
}

/** The branch every board/dashboard/menu query is scoped to. Prefer the signed-in staff member's home
 * branch; otherwise (e.g. mock mode, where there's no token so no user) fall back to the business's
 * default branch, then the first — so the board stays populated without a signed-in user. Mirrors the
 * owner app's `useActiveBranchId`. */
export function useBranchId(): string | null {
  const { user } = useAuth()
  const branchesQ = useQuery({
    queryKey: kitchenKeys.branches(),
    queryFn: () => apiClient.get<NamedView[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 10 * 60 * 1000,
  })
  if (user?.homeBranchId) return user.homeBranchId
  const branches = (branchesQ.data ?? []) as Array<NamedView & { isDefault?: boolean }>
  return branches.find((b) => b.isDefault)?.id ?? branches[0]?.id ?? null
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

export function useOrders(branchId: string | null) {
  return useQuery({
    queryKey: kitchenKeys.orders(branchId ?? ''),
    queryFn: () => apiClient.get<OrderView[]>(EP.STAFF_BRANCH_ORDERS(branchId!)),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
  })
}

export function useTickets(branchId: string | null) {
  return useQuery({
    queryKey: kitchenKeys.tickets(branchId ?? ''),
    queryFn: () => apiClient.get<TicketView[]>(`${EP.STAFF_BRANCH_TICKETS(branchId!)}?status=all`),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
  })
}

export function useStations(branchId: string | null) {
  return useQuery({
    queryKey: kitchenKeys.stations(branchId ?? ''),
    queryFn: async () => {
      const rows = (await apiClient.get<StationView[]>(EP.STAFF_BRANCH_STATIONS(branchId!))) ?? []
      return rows.slice().sort((a, b) => a.sortOrder - b.sortOrder)
    },
    enabled: !!branchId,
  })
}

export function useStaffTables(branchId: string | null) {
  return useQuery({
    queryKey: kitchenKeys.tables(branchId ?? ''),
    queryFn: () => apiClient.get<StaffTableView[]>(EP.STAFF_BRANCH_TABLES(branchId!)),
    enabled: !!branchId,
  })
}

export function useKitchenItems() {
  return useQuery({
    queryKey: kitchenKeys.items(),
    queryFn: () => apiClient.get<KitchenItemView[]>(EP.KITCHEN_ITEMS),
  })
}

/** Restaurant + branch name for the shell header. Non-critical: failures fall back to blank names. */
export function useKitchenHeader(branchId: string | null) {
  const business = useQuery({
    queryKey: kitchenKeys.business(),
    queryFn: () => apiClient.get<NamedView>(EP.OWNER_BUSINESS_PROFILE),
    staleTime: 5 * 60 * 1000,
  })
  const branches = useQuery({
    queryKey: kitchenKeys.branches(),
    queryFn: () => apiClient.get<NamedView[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 5 * 60 * 1000,
  })
  return {
    restaurantName: business.data?.name ?? '',
    branchName: (branches.data ?? []).find((b) => b.id === branchId)?.name ?? '',
  }
}

/* ── Live updates: SSE invalidation + the 10s poll (refetchInterval) above ───────────────────── */

/** Subscribe to the order/ticket SSE events and invalidate the board/dashboard queries (debounced),
 * mirroring the old screens' behaviour. The `refetchInterval` on the queries is the poll fallback. */
export function useKitchenLiveSync(branchId: string | null) {
  const qc = useQueryClient()
  useEffect(() => {
    if (!branchId) return
    let debounce: number | undefined
    const refresh = () => {
      window.clearTimeout(debounce)
      debounce = window.setTimeout(() => {
        qc.invalidateQueries({ queryKey: kitchenKeys.orders(branchId) })
        qc.invalidateQueries({ queryKey: kitchenKeys.tickets(branchId) })
      }, 150)
    }
    const onNewOrder = () => {
      refresh()
      if (kitchenSoundOn()) playChime('order')
    }
    const unsubs = [
      sseClient.subscribe('order.order.created', onNewOrder),
      sseClient.subscribe('order.order.status_changed', refresh),
      sseClient.subscribe('order.ticket.updated', refresh),
    ]
    return () => {
      window.clearTimeout(debounce)
      unsubs.forEach((u) => u())
    }
  }, [branchId, qc])
}

/* ── Mutations ───────────────────────────────────────────────────────────────────────────────── */

/** Invalidate everything the board/dashboard reads for a branch, after a mutation. */
function useInvalidateBranch(branchId: string | null) {
  const qc = useQueryClient()
  return () => {
    if (!branchId) return
    qc.invalidateQueries({ queryKey: kitchenKeys.orders(branchId) })
    qc.invalidateQueries({ queryKey: kitchenKeys.tickets(branchId) })
    qc.invalidateQueries({ queryKey: kitchenKeys.stations(branchId) })
  }
}

export function useTicketActions(branchId: string | null) {
  const invalidate = useInvalidateBranch(branchId)

  const start = useMutation({
    mutationFn: (ticketId: string) => apiClient.post(EP.STAFF_TICKET_START(ticketId), {}),
    onSuccess: invalidate,
  })
  const ready = useMutation({
    mutationFn: (ticketId: string) => apiClient.post(EP.STAFF_TICKET_READY(ticketId), {}),
    onSuccess: invalidate,
  })
  const toggleLine = useMutation({
    mutationFn: (v: { ticketId: string; lineId: string }) =>
      apiClient.post(EP.STAFF_TICKET_LINE_DONE(v.ticketId, v.lineId), {}),
    onSuccess: invalidate,
  })
  const routeStation = useMutation({
    mutationFn: (v: { ticketId: string; stationId: string | null }) =>
      apiClient.post(EP.STAFF_TICKET_STATION(v.ticketId), { stationId: v.stationId }),
    onSuccess: invalidate,
  })

  return { start, ready, toggleLine, routeStation }
}

export function useStationActions(branchId: string | null) {
  const qc = useQueryClient()
  const invalidate = () => {
    if (branchId) qc.invalidateQueries({ queryKey: kitchenKeys.stations(branchId) })
  }

  const create = useMutation({
    mutationFn: (v: { name: string; sortOrder: number }) =>
      apiClient.post(EP.STAFF_BRANCH_STATIONS(branchId!), v),
    onSuccess: invalidate,
  })
  const rename = useMutation({
    mutationFn: (v: { id: string; name: string; sortOrder: number }) =>
      apiClient.patch(EP.STAFF_STATION(v.id), { name: v.name, sortOrder: v.sortOrder }),
    onSuccess: invalidate,
  })
  const remove = useMutation({
    mutationFn: (id: string) => apiClient.delete(EP.STAFF_STATION(id)),
    onSuccess: invalidate,
  })

  return { create, rename, remove }
}

export function useAvailabilityAction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (v: AvailabilityInput) => apiClient.post(EP.KITCHEN_AVAILABILITY, v),
    onSuccess: () => qc.invalidateQueries({ queryKey: kitchenKeys.items() }),
  })
}
