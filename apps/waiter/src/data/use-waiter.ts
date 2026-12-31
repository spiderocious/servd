import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP, sseClient, useAuth } from '@servd/api'
import { playChime } from '@servd/ui'

/** Waiter notification-sound preference (localStorage; defaults on). A new waiter call and a new order
 * each play a distinct tone. */
function waiterSoundOn(): boolean {
  try {
    return window.localStorage.getItem('servd.waiter.sound') !== 'off'
  } catch {
    return false
  }
}
import type {
  CallView,
  FloorTableRow,
  MeShiftView,
  OrderView,
  RosterEntryView,
  TableLabel,
} from './types'

const POLL_MS = 10_000

/** Minimal branch shape — the waiter only needs the id to resolve a default branch in mock mode. */
interface NamedView {
  id: string
  name: string
  isDefault?: boolean
}

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const waiterKeys = {
  calls: (branchId: string) => ['waiter', 'calls', branchId] as const,
  orders: (branchId: string) => ['waiter', 'orders', branchId] as const,
  floor: (branchId: string) => ['waiter', 'floor', branchId] as const,
  roster: (branchId: string) => ['waiter', 'roster', branchId] as const,
  tables: (branchId: string) => ['waiter', 'tables', branchId] as const,
  order: (id: string) => ['waiter', 'order', id] as const,
  shift: () => ['waiter', 'shift'] as const,
  branches: () => ['waiter', 'branches'] as const,
}

/** The branch every query is scoped to. Prefer the signed-in staff member's home branch; otherwise
 * (mock mode, where there's no token so no user) fall back to the business's default branch, then the
 * first — so the floor/calls stay populated without a signed-in user. Mirrors the kitchen/owner apps. */
export function useBranchId(): string | null {
  const { user } = useAuth()
  const branchesQ = useQuery({
    queryKey: waiterKeys.branches(),
    queryFn: () => apiClient.get<NamedView[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 10 * 60 * 1000,
  })
  if (user?.homeBranchId) return user.homeBranchId
  const branches = branchesQ.data ?? []
  return branches.find((b) => b.isDefault)?.id ?? branches[0]?.id ?? null
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

export function useCalls(branchId: string | null) {
  return useQuery({
    queryKey: waiterKeys.calls(branchId ?? ''),
    queryFn: () => apiClient.get<CallView[]>(EP.STAFF_BRANCH_CALLS(branchId!)),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
  })
}

export function useOrders(branchId: string | null) {
  return useQuery({
    queryKey: waiterKeys.orders(branchId ?? ''),
    queryFn: () => apiClient.get<OrderView[]>(EP.STAFF_BRANCH_ORDERS(branchId!)),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
  })
}

export function useFloor(branchId: string | null) {
  return useQuery({
    queryKey: waiterKeys.floor(branchId ?? ''),
    queryFn: () => apiClient.get<FloorTableRow[]>(EP.STAFF_BRANCH_FLOOR(branchId!)),
    enabled: !!branchId,
    refetchInterval: POLL_MS,
  })
}

export function useRoster(branchId: string | null) {
  return useQuery({
    queryKey: waiterKeys.roster(branchId ?? ''),
    queryFn: () => apiClient.get<RosterEntryView[]>(EP.STAFF_BRANCH_ROSTER(branchId!)),
    enabled: !!branchId,
    staleTime: 60_000,
  })
}

export function useTableLabels(branchId: string | null) {
  return useQuery({
    queryKey: waiterKeys.tables(branchId ?? ''),
    queryFn: () => apiClient.get<TableLabel[]>(EP.STAFF_BRANCH_TABLES(branchId!)),
    enabled: !!branchId,
    staleTime: 10 * 60 * 1000,
  })
}

export function useLinkedOrder(orderId: string | null) {
  return useQuery({
    queryKey: waiterKeys.order(orderId ?? ''),
    queryFn: () => apiClient.get<OrderView>(EP.STAFF_ORDER(orderId!)),
    enabled: !!orderId,
  })
}

/** The waiter's own shift: GET /staff/shift, the source of truth for the Me screen. */
export function useShiftQuery() {
  return useQuery({
    queryKey: waiterKeys.shift(),
    queryFn: () => apiClient.get<MeShiftView>(EP.STAFF_SHIFT),
  })
}

/* ── Live sync (SSE) ─────────────────────────────────────────────────────────────────────────── */

/** Subscribe to the call + order streams and invalidate the branch-scoped queries on any event
 * (debounced). Keeps the floor/calls/orders live, exactly like the old per-screen SSE wiring. */
export function useWaiterLiveSync(branchId: string | null) {
  const qc = useQueryClient()
  useEffect(() => {
    if (!branchId) return
    let debounce: number | undefined
    const bump = () => {
      window.clearTimeout(debounce)
      debounce = window.setTimeout(() => {
        void qc.invalidateQueries({ queryKey: waiterKeys.calls(branchId) })
        void qc.invalidateQueries({ queryKey: waiterKeys.orders(branchId) })
        void qc.invalidateQueries({ queryKey: waiterKeys.floor(branchId) })
      }, 150)
    }
    const onNewCall = () => {
      bump()
      if (waiterSoundOn()) playChime('call')
    }
    const onNewOrder = () => {
      bump()
      if (waiterSoundOn()) playChime('order')
    }
    const unsubs = [
      sseClient.subscribe('call.call.created', onNewCall),
      sseClient.subscribe('call.call.accepted', bump),
      sseClient.subscribe('call.call.passed', bump),
      sseClient.subscribe('call.call.done', bump),
      sseClient.subscribe('call.call.cancelled', bump),
      sseClient.subscribe('order.order.created', onNewOrder),
      sseClient.subscribe('order.order.status_changed', bump),
    ]
    return () => {
      window.clearTimeout(debounce)
      unsubs.forEach((u) => u())
    }
  }, [branchId, qc])
}

/* ── Mutations ───────────────────────────────────────────────────────────────────────────────── */

/** Invalidate the branch-scoped lists after a mutation settles. */
function useBranchInvalidate(branchId: string | null) {
  const qc = useQueryClient()
  return () => {
    if (!branchId) return
    void qc.invalidateQueries({ queryKey: waiterKeys.calls(branchId) })
    void qc.invalidateQueries({ queryKey: waiterKeys.orders(branchId) })
    void qc.invalidateQueries({ queryKey: waiterKeys.floor(branchId) })
  }
}

export function useCallActions(branchId: string | null) {
  const invalidate = useBranchInvalidate(branchId)
  const accept = useMutation({
    mutationFn: (id: string) => apiClient.post(EP.STAFF_CALL_ACCEPT(id), {}),
    onSettled: invalidate,
  })
  const pass = useMutation({
    mutationFn: (id: string) => apiClient.post(EP.STAFF_CALL_PASS(id), {}),
    onSettled: invalidate,
  })
  const done = useMutation({
    mutationFn: (id: string) => apiClient.post(EP.STAFF_CALL_DONE(id), {}),
    onSettled: invalidate,
  })
  // "Call for help": raise a hand to the floor from the table you're attending (table/area optional).
  const help = useMutation({
    mutationFn: (ctx: { tableId: string | null; areaId: string | null }) =>
      apiClient.post(EP.STAFF_CALL_HELP(branchId ?? ''), {
        ...(ctx.tableId ? { tableId: ctx.tableId } : {}),
        ...(ctx.areaId ? { areaId: ctx.areaId } : {}),
      }),
    onSettled: invalidate,
  })
  return { accept, pass, done, help }
}

export function useOrderActions(branchId: string | null) {
  const invalidate = useBranchInvalidate(branchId)
  const serve = useMutation({
    mutationFn: (id: string) => apiClient.post(EP.STAFF_ORDER_SERVE(id), {}),
    onSettled: invalidate,
  })
  return { serve }
}

export function useSessionActions(branchId: string | null) {
  const invalidate = useBranchInvalidate(branchId)
  const setSeated = useMutation({
    mutationFn: ({ sessionId, seatedCount }: { sessionId: string; seatedCount: number | null }) =>
      apiClient.post(EP.STAFF_SESSION_SEATED(sessionId), { seatedCount }),
    onSettled: invalidate,
  })
  const assign = useMutation({
    mutationFn: ({ sessionId, ownerUserId }: { sessionId: string; ownerUserId: string | null }) =>
      apiClient.post(EP.STAFF_SESSION_ASSIGN(sessionId), { ownerUserId }),
    onSettled: invalidate,
  })
  const close = useMutation({
    mutationFn: (sessionId: string) => apiClient.post(EP.STAFF_SESSION_CLOSE(sessionId), {}),
    onSettled: invalidate,
  })
  return { setSeated, assign, close }
}

export function useShiftActions() {
  const qc = useQueryClient()
  const refresh = () => qc.invalidateQueries({ queryKey: waiterKeys.shift() })
  const start = useMutation({
    mutationFn: ({ branchId, areasTonight }: { branchId: string; areasTonight?: string[] }) =>
      apiClient.post(EP.STAFF_SHIFT_START, { branchId, areasTonight }),
    onSettled: refresh,
  })
  const startBreak = useMutation({
    mutationFn: ({ coverUserId, minutes }: { coverUserId: string | null; minutes: number | null }) =>
      apiClient.post(EP.STAFF_SHIFT_BREAK, { coverUserId, minutes }),
    onSettled: refresh,
  })
  const endBreak = useMutation({
    mutationFn: () => apiClient.post(EP.STAFF_SHIFT_RESUME, {}),
    onSettled: refresh,
  })
  const endShift = useMutation({
    mutationFn: (handoverUserId: string | null) => apiClient.post(EP.STAFF_SHIFT_END, { handoverUserId }),
    onSettled: refresh,
  })
  return { start, startBreak, endBreak, endShift }
}
