import { useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP, sseClient } from '@servd/api'
import { playChime } from '@servd/ui'

/** The owner sound preference lives in localStorage under this key (see use-sound.ts). Read directly
 * here so the SSE handler can decide whether to chime without threading the hook through. */
function soundOn(): boolean {
  try {
    return window.localStorage.getItem('servd.owner.sound') !== 'off'
  } catch {
    return false
  }
}

/** Query key for the live incoming-orders count (the Orders nav badge). */
export const ordersCountKey = (branchId: string) => ['owner', 'orders-count', branchId] as const

/**
 * The live count of incoming orders for the Orders nav badge. Ported from the old shell's
 * poll-every-10s + SSE-nudge pattern, but expressed the persona way: a `useQuery` with
 * `staleTime: 0` + `refetchInterval` for the baseline poll, and an effect that invalidates the key
 * on the two order SSE events so the badge updates immediately instead of waiting for the next tick.
 * Returns 0 until a branch + data exist.
 */
export function useOrdersCount(branchId: string | null | undefined): number {
  const queryClient = useQueryClient()
  const id = branchId ?? ''

  const { data } = useQuery({
    queryKey: ordersCountKey(id),
    queryFn: () =>
      apiClient.get<unknown[]>(`${EP.STAFF_BRANCH_ORDERS(id)}?status=incoming`),
    enabled: !!branchId,
    staleTime: 0,
    refetchInterval: 10_000,
  })

  useEffect(() => {
    if (!branchId) return
    const invalidate = () => {
      void queryClient.invalidateQueries({ queryKey: ordersCountKey(id) })
    }
    const onNewOrder = () => {
      invalidate()
      if (soundOn()) playChime('order')
    }
    const unsubs = [
      sseClient.subscribe('order.order.created', onNewOrder),
      sseClient.subscribe('order.order.status_changed', invalidate),
    ]
    return () => unsubs.forEach((u) => u())
  }, [branchId, id, queryClient])

  return data?.length ?? 0
}
