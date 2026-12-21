import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP, useAuth } from '@servd/api'
import type { BranchView } from '../../../app/shell/types/shell'
import type { OrderView, TicketView } from '../types/orders'

/* ── Branch resolution ───────────────────────────────────────────────────────────────────────────
 * The board is branch-scoped. Prefer the signed-in staff/owner's home branch; otherwise (e.g. mock
 * mode, where there's no token so no user) fall back to the business's default branch, then the
 * first. This keeps the board populated without a signed-in user. */

export function useActiveBranchId(): string | null {
  const { user } = useAuth()
  const branchesQ = useQuery({
    queryKey: ['owner', 'business', 'branches'] as const,
    queryFn: () => apiClient.get<BranchView[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 10 * 60 * 1000,
  })
  if (user?.homeBranchId) return user.homeBranchId
  const branches = branchesQ.data ?? []
  return branches.find((b) => b.isDefault)?.id ?? branches[0]?.id ?? null
}

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────────── */

export const orderKeys = {
  // `day` (ISO YYYY-MM-DD) or '' for the live board — part of the key so switching dates refetches
  // and caches per-day (note-2 #30).
  orders: (branchId: string, day = '') => ['staff', 'branches', branchId, 'orders', day] as const,
  tickets: (branchId: string) => ['staff', 'branches', branchId, 'tickets'] as const,
}

/** The UTC [from,to] ISO instants bounding a local calendar day — the window the orders board sends
 * as ?from=&to= to show just that day's orders. */
function dayWindow(day: string): { from: string; to: string } {
  const [y, m, d] = day.split('-').map(Number)
  const from = new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1, 0, 0, 0, 0)
  const to = new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1, 23, 59, 59, 999)
  return { from: from.toISOString(), to: to.toISOString() }
}

/** The board polls so a new order or a kitchen bump appears without a manual refresh. (The real
 * screen also listens on SSE; the poll is the dropped-connection fallback — in mock mode it's the
 * only driver, which is fine.) */
const POLL_MS = 15 * 1000

/**
 * The order board, optionally pinned to a single day (note-2 #30). `day` is a local ISO date
 * (YYYY-MM-DD) or null for the LIVE board (today's active orders, polled). A past day sends the full
 * UTC day window as ?from=&to= — its orders are historical, so the board stops polling (nothing new
 * lands on a past day) and the stages fill from that day's records.
 */
export function useOrders(branchId: string | null, day: string | null = null) {
  const live = !day
  return useQuery({
    queryKey: orderKeys.orders(branchId ?? '', day ?? ''),
    queryFn: () => {
      if (!day) return apiClient.get<OrderView[]>(EP.STAFF_BRANCH_ORDERS(branchId as string))
      const { from, to } = dayWindow(day)
      return apiClient.get<OrderView[]>(
        `${EP.STAFF_BRANCH_ORDERS(branchId as string)}?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
      )
    },
    enabled: !!branchId,
    // Only the live board polls; a past day is static.
    refetchInterval: live ? POLL_MS : false,
    staleTime: live ? 0 : 60 * 1000,
  })
}

export function useTickets(branchId: string | null) {
  return useQuery({
    queryKey: orderKeys.tickets(branchId ?? ''),
    queryFn: () => apiClient.get<TicketView[]>(EP.STAFF_BRANCH_TICKETS(branchId as string)),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
    staleTime: 0,
  })
}

/* ── Mutations ────────────────────────────────────────────────────────────────────────────────────
 * Each action hits its staff endpoint, then invalidates the board so orders + tickets re-read. These
 * are low-frequency, high-stakes transitions (not optimistic): the server decides the new state and
 * the refetch reflects it, so a rejected transition can't leave a wrong card on the board. */

function useBoardMutation<Vars>(
  branchId: string | null,
  fn: (vars: Vars) => Promise<unknown>,
) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: () => {
      if (!branchId) return
      qc.invalidateQueries({ queryKey: orderKeys.orders(branchId) })
      qc.invalidateQueries({ queryKey: orderKeys.tickets(branchId) })
    },
  })
}

export function useStartTicket(branchId: string | null) {
  return useBoardMutation(branchId, (ticketId: string) =>
    apiClient.post(EP.STAFF_TICKET_START(ticketId), {}),
  )
}

export function useReadyTicket(branchId: string | null) {
  return useBoardMutation(branchId, (ticketId: string) =>
    apiClient.post(EP.STAFF_TICKET_READY(ticketId), {}),
  )
}

export function useServeOrder(branchId: string | null) {
  return useBoardMutation(branchId, (orderId: string) =>
    apiClient.post(EP.STAFF_ORDER_SERVE(orderId), {}),
  )
}

export function useBumpPrep(branchId: string | null) {
  return useBoardMutation(branchId, (orderId: string) =>
    apiClient.post(EP.STAFF_ORDER_BUMP_PREP(orderId), { addMinutes: 5 }),
  )
}

export function useVoidOrder(branchId: string | null) {
  return useBoardMutation(branchId, (orderId: string) =>
    apiClient.post(EP.STAFF_ORDER_VOID(orderId), {}),
  )
}

export function useCollectCash(branchId: string | null) {
  return useBoardMutation(branchId, (orderId: string) =>
    apiClient.post(EP.STAFF_PAYMENT_CASH, { orderId }, { idempotencyKey: crypto.randomUUID() }),
  )
}
