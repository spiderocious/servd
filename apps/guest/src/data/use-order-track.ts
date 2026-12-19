import { useCallback, useEffect, useRef, useState } from 'react'
import { apiClient, EP } from '@servd/api'
import type { OrderTrackView } from './types'

/**
 * Guest order lifecycle: incoming → preparing (auto, 30s after placedAt) → ready → served; voided is
 * terminal. No SSE for guests, so this polls GET /orders/ref/:ref/track. Ported verbatim from the old
 * frontend.
 */
export type OrderPhase = 'incoming' | 'preparing' | 'ready' | 'served' | 'voided'

const POLL_MS = 5000

export interface OrderTrack {
  phase: OrderPhase | null
  track: OrderTrackView | null
}

function phaseFor(status: string): OrderPhase {
  if (status === 'preparing' || status === 'ready' || status === 'served' || status === 'voided') {
    return status
  }
  return 'incoming'
}

export function useOrderTrack(ref: string | null) {
  const [state, setState] = useState<OrderTrack>({ phase: null, track: null })
  const poller = useRef<number | null>(null)

  const stop = useCallback(() => {
    if (poller.current !== null) {
      window.clearInterval(poller.current)
      poller.current = null
    }
  }, [])

  const poll = useCallback(
    (orderRef: string) => {
      apiClient
        .get<OrderTrackView>(EP.ORDER_TRACK(orderRef), { skipAuth: true })
        .then((view) => {
          setState({ phase: phaseFor(view.status), track: view })
          if (view.status === 'served' || view.status === 'voided') stop()
        })
        .catch(() => {
          // transient poll failure keeps the last known phase
        })
    },
    [stop],
  )

  useEffect(() => {
    if (!ref) {
      stop()
      setState({ phase: null, track: null })
      return
    }
    poll(ref)
    poller.current = window.setInterval(() => poll(ref), POLL_MS)
    return stop
  }, [ref, poll, stop])

  return state
}
