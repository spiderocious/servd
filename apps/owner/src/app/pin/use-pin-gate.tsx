import { useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ApiError } from '@servd/core'
import { apiClient, EP } from '@servd/api'
import { PinPrompt } from '@servd/ui'

/** What a PIN reference is for. A reference minted for one purpose is rejected for another (server-side). */
export type PinPurpose =
  | 'payout.request'
  | 'payout.approve'
  | 'payout.auto-settings'
  | 'payout.default-account'
  | 'payout.pin-change'

/** Header the API reads the reference from on protected routes. */
export const PIN_REF_HEADER = 'X-Pin-Ref'

/** The headers to attach to a protected call (empty when no reference is needed). */
export const pinHeaders = (pinRef?: string): Record<string, string> => (pinRef ? { [PIN_REF_HEADER]: pinRef } : {})

const PIN_REQUIRED = 'SV-PIN-ERR-0001'
const PIN_REF_INVALID = 'SV-PIN-ERR-0002'

/** Thrown when the owner closes the PIN prompt — callers should treat it as "never mind", not an error. */
export class PinCancelledError extends Error {
  constructor() {
    super('PIN prompt cancelled')
    this.name = 'PinCancelledError'
  }
}

/** Exchanges the typed PIN for a one-time reference for `purpose` (rejects with the server's message on a wrong PIN or
 * a lockout). For screens that collect the PIN inside their own step (the Confirm payout screen) instead of the prompt. */
export async function verifyPayoutPin(pin: string, purpose: PinPurpose): Promise<string> {
  const res = await apiClient.post<{ pinRef: string }>(EP.OWNER_PAYOUT_PIN_VERIFY, { pin, purpose })
  if (!res) throw new Error('Could not verify your PIN.')
  return res.pinRef
}

interface Pending {
  purpose: PinPurpose
  title: string | undefined
  resolve: (pinRef: string) => void
  reject: (e: unknown) => void
}

export interface PinGate {
  /**
   * Runs a protected action. It is first tried with no reference; if the API says a PIN is required (or the
   * reference was stale), the PIN prompt opens, the PIN is exchanged for a one-time reference, and the action is
   * retried once with it. Screens never see or keep the PIN. Rejects with `PinCancelledError` if the owner cancels.
   */
  run: <T>(purpose: PinPurpose, action: (pinRef?: string) => Promise<T>, opts?: { title?: string }) => Promise<T>
  /** Render this once in the screen (the prompt dialog). */
  element: ReactNode
}

export function usePinGate(): PinGate {
  const [pending, setPending] = useState<Pending | null>(null)
  const pendingRef = useRef<Pending | null>(null)

  const ask = useCallback(
    (purpose: PinPurpose, title?: string) =>
      new Promise<string>((resolve, reject) => {
        const p: Pending = { purpose, title, resolve, reject }
        pendingRef.current = p
        setPending(p)
      }),
    [],
  )

  const run = useCallback<PinGate['run']>(
    async (purpose, action, opts) => {
      try {
        return await action(undefined)
      } catch (e) {
        if (!(e instanceof ApiError) || (e.code !== PIN_REQUIRED && e.code !== PIN_REF_INVALID)) throw e
        const ref = await ask(purpose, opts?.title)
        return action(ref)
      }
    },
    [ask],
  )

  const element = (
    <PinPrompt
      open={pending !== null}
      {...(pending?.title ? { title: pending.title } : {})}
      onSubmit={async (pin) => {
        const p = pendingRef.current
        if (!p) return
        try {
          const res = await apiClient.post<{ pinRef: string }>(EP.OWNER_PAYOUT_PIN_VERIFY, { pin, purpose: p.purpose })
          if (!res) throw new Error('Could not verify your PIN.')
          pendingRef.current = null
          setPending(null)
          p.resolve(res.pinRef)
        } catch (e) {
          // Show the server's message (wrong PIN / locked out) inline and keep the prompt open.
          throw e instanceof Error ? e : new Error('Could not verify your PIN.')
        }
      }}
      onCancel={() => {
        const p = pendingRef.current
        pendingRef.current = null
        setPending(null)
        p?.reject(new PinCancelledError())
      }}
    />
  )

  return { run, element }
}
