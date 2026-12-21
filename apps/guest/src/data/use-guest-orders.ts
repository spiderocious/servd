import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQueries } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { ApiError } from '@servd/core'
import type { OrderTrackView } from './types'
import type { OrderPhase } from './use-order-track'

const POLL_MS = 5000
/** A tracked order is dropped from the tray this long after it was placed (a new visit starts clean). */
const KEEP_MS = 12 * 60 * 60 * 1000
const MAX_ORDERS = 6

const storageKey = (tableToken: string) => `servd.menu.orders.${tableToken}`

function load(tableToken: string | undefined): string[] {
  if (!tableToken) return []
  try {
    const raw = window.localStorage.getItem(storageKey(tableToken))
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((r): r is string => typeof r === 'string').slice(-MAX_ORDERS) : []
  } catch {
    return []
  }
}

function phaseOf(status: string | undefined): OrderPhase | null {
  if (!status) return null
  return status === 'preparing' || status === 'ready' || status === 'served' || status === 'voided' ? status : 'incoming'
}

export interface GuestOrder {
  ref: string
  /** 1-based, in the order the guest placed them ("Order 1"). */
  number: number
  track: OrderTrackView | null
  phase: OrderPhase | null
}

/**
 * Every order this guest has placed at this table on this device: the refs are kept in localStorage
 * (per table token) and each one is tracked by polling `GET /orders/ref/:ref/track` until it is served
 * or voided — TanStack Query owns the polling (guests have no SSE). `add` registers a just-placed order.
 * Orders placed more than 12h ago are dropped so a returning guest never sees yesterday's tray.
 */
export function useGuestOrders(tableToken: string | undefined) {
  const [refs, setRefs] = useState<string[]>(() => load(tableToken))

  useEffect(() => {
    if (tableToken) window.localStorage.setItem(storageKey(tableToken), JSON.stringify(refs))
  }, [refs, tableToken])

  const results = useQueries({
    queries: refs.map((ref) => ({
      queryKey: ['guest', 'order-track', ref] as const,
      queryFn: () => apiClient.get<OrderTrackView>(EP.ORDER_TRACK(ref), { skipAuth: true }),
      refetchInterval: (q: { state: { data?: OrderTrackView } }) => {
        const s = q.state.data?.status
        return s === 'served' || s === 'voided' ? false : POLL_MS
      },
      retry: (count: number, err: unknown) => !(err instanceof ApiError && err.isNotFound()) && count < 1,
    })),
  })

  // An order the server no longer knows (purged / wrong environment) is dropped from the tray instead of
  // erroring forever.
  const goneKey = results.map((r) => (r.error instanceof ApiError && r.error.isNotFound() ? '1' : '0')).join('')
  useEffect(() => {
    setRefs((prev) => {
      const next = prev.filter((_, i) => goneKey[i] !== '1')
      return next.length === prev.length ? prev : next
    })
  }, [goneKey])

  const orders: GuestOrder[] = useMemo(() => {
    const now = Date.now()
    return refs
      .map((ref, i) => {
        const track = results[i]?.data ?? null
        return { ref, number: i + 1, track, phase: phaseOf(track?.status) }
      })
      .filter((o) => !o.track || now - new Date(o.track.placedAt).getTime() < KEEP_MS)
    // `results` changes identity every render; the data it carries is what matters.
  }, [refs, results.map((r) => r.dataUpdatedAt).join(',')])

  const add = useCallback((ref: string) => setRefs((prev) => (prev.includes(ref) ? prev : [...prev, ref].slice(-MAX_ORDERS))), [])

  /** Orders still on their way to the table (not served / voided). */
  const active = orders.filter((o) => o.phase !== 'served' && o.phase !== 'voided')
  return { orders, active, add }
}

/** `Date.now()` that re-renders every `ms` while `enabled` — drives the live "time spent" counters. */
export function useNow(ms: number, enabled: boolean): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!enabled) return
    const id = window.setInterval(() => setNow(Date.now()), ms)
    return () => window.clearInterval(id)
  }, [ms, enabled])
  return now
}
