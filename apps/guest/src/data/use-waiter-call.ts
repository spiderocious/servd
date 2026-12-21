import { useCallback, useEffect, useRef, useState } from 'react'
import { apiClient, EP } from '@servd/api'
import type { CallGuestView } from './types'

/**
 * Guest waiter-call lifecycle: POST /calls/:tableToken to request, then poll GET /calls/track/:id —
 * there is no SSE for guests (GET /stream requires a staff token the guest never has), so polling is
 * the only mechanism. The CallGuestView only reports {status, estimateSeconds, takingLonger,
 * createdAt}; the UI derives finding/onTheWay/late/arrived from status + takingLonger. "done" is
 * treated as arrived. Ported verbatim from the old frontend.
 */
export type WaiterPhase = 'idle' | 'finding' | 'onTheWay' | 'late' | 'arrived'

const POLL_MS = 4000

export interface WaiterCall {
  phase: WaiterPhase
  id: string | null
  reasonId: string | null
  note: string
  sentAt: Date | null
  estimateSeconds: number
  elapsedSeconds: number
  error: string | null
  /** From the server: shown on the status card ("Tunde is on the way", "Table 2 · Get the bill"). */
  waiterName: string
  reasonLabel: string
  tableLabel: string
  acceptedAt: Date | null
  doneAt: Date | null
}

const IDLE: WaiterCall = {
  phase: 'idle',
  id: null,
  reasonId: null,
  note: '',
  sentAt: null,
  estimateSeconds: 0,
  elapsedSeconds: 0,
  error: null,
  waiterName: '',
  reasonLabel: '',
  tableLabel: '',
  acceptedAt: null,
  doneAt: null,
}

/** The server-supplied display fields of a call, as call-state patches. */
function detailsOf(view: CallGuestView): Partial<WaiterCall> {
  return {
    waiterName: view.waiterName ?? '',
    reasonLabel: view.reasonLabel ?? '',
    tableLabel: view.tableLabel ?? '',
    acceptedAt: view.acceptedAt ? new Date(view.acceptedAt) : null,
    doneAt: view.doneAt ? new Date(view.doneAt) : null,
  }
}

function phaseFor(view: CallGuestView): WaiterPhase {
  if (view.status === 'done' || view.status === 'cancelled') return 'arrived'
  if (view.takingLonger) return 'late'
  if (view.status === 'accepted') return 'onTheWay'
  return 'finding'
}

export function useWaiterCall(tableToken: string | undefined) {
  const [call, setCall] = useState<WaiterCall>(IDLE)
  const poller = useRef<number | null>(null)
  const tickTimer = useRef<number | null>(null)

  const stop = useCallback(() => {
    if (poller.current !== null) {
      window.clearInterval(poller.current)
      poller.current = null
    }
    if (tickTimer.current !== null) {
      window.clearInterval(tickTimer.current)
      tickTimer.current = null
    }
  }, [])

  const poll = useCallback(
    (callId: string) => {
      apiClient
        .get<CallGuestView>(EP.CALL_TRACK(callId), { skipAuth: true })
        .then((view) => {
          setCall((prev) => ({ ...prev, ...detailsOf(view), phase: phaseFor(view), estimateSeconds: view.estimateSeconds }))
          if (view.status === 'done' || view.status === 'cancelled') stop()
        })
        .catch(() => {
          // transient poll failure keeps the last known phase
        })
    },
    [stop],
  )

  const request = useCallback(
    (reasonId: string | null, note: string) => {
      if (!tableToken) return
      stop()
      const sentAt = new Date()
      setCall({ ...IDLE, phase: 'finding', reasonId, note, sentAt })
      apiClient
        .post<CallGuestView>(
          EP.GUEST_CALL(tableToken),
          { reasonId: reasonId ?? undefined, note: note || undefined },
          { skipAuth: true },
        )
        .then((view) => {
          setCall((prev) => ({ ...prev, ...detailsOf(view), id: view.id, phase: phaseFor(view), estimateSeconds: view.estimateSeconds }))
          poller.current = window.setInterval(() => poll(view.id), POLL_MS)
          tickTimer.current = window.setInterval(() => {
            setCall((prev) => ({ ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }))
          }, 1000)
        })
        .catch(() => {
          setCall({ ...IDLE, error: "Couldn't send your request. Please try again." })
        })
    },
    [tableToken, stop, poll],
  )

  const callAgain = useCallback(() => {
    request(call.reasonId, call.note)
  }, [call.reasonId, call.note, request])

  const cancel = useCallback(() => {
    const id = call.id
    stop()
    setCall(IDLE)
    if (id) {
      apiClient.post(EP.CALL_TRACK_CANCEL(id), {}, { skipAuth: true }).catch(() => {
        // best-effort; the guest has already moved on locally
      })
    }
  }, [call.id, stop])

  const reset = useCallback(() => {
    stop()
    setCall(IDLE)
  }, [stop])

  useEffect(() => stop, [stop])

  return { call, request, callAgain, cancel, reset }
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds))
  const mm = String(Math.floor(s / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return `${mm}:${ss}`
}
