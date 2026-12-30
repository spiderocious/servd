import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { sseClient } from '@servd/api'
import { formatMoney } from '@servd/core'
import { useToast } from '@servd/ui'
import { usePreferences } from '../../../features/settings/api/use-business'

interface PayoutEvent {
  amountMinor?: number
  currency?: string
  reason?: string
}

type ToastKind = 'success' | 'error' | 'info'

const EVENTS: ReadonlyArray<{ kind: string; text: (amount: string, e: PayoutEvent) => string; tone: ToastKind }> = [
  { kind: 'payout.payout.requested', text: (a) => `Payout of ${a} requested.`, tone: 'info' },
  { kind: 'payout.payout.approved', text: (a) => `Payout of ${a} approved.`, tone: 'info' },
  { kind: 'payout.payout.completed', text: (a) => `Payout of ${a} sent to your bank.`, tone: 'success' },
  {
    kind: 'payout.payout.failed',
    text: (a, e) => `Payout of ${a} failed${e.reason ? `: ${e.reason}` : ''}. The money is back in your balance.`,
    tone: 'error',
  },
]

/**
 * C-08 payout alerts: the live half of the "Payout alerts" switch (the email half is sent by the
 * worker). Toasts when a payout is requested / approved / sent / fails, wherever the owner is in the
 * console, and refreshes the Finance data. The data refresh always happens; the toast only when the
 * switch is on.
 */
export function usePayoutAlerts(enabled: boolean) {
  const { toast } = useToast()
  const qc = useQueryClient()
  const { prefs } = usePreferences()
  const alertsOn = useRef(prefs.payoutAlerts)
  alertsOn.current = prefs.payoutAlerts

  useEffect(() => {
    if (!enabled) return
    const unsubs = EVENTS.map((ev) =>
      sseClient.subscribe(ev.kind, (data) => {
        void qc.invalidateQueries({ queryKey: ['owner', 'payouts'] })
        void qc.invalidateQueries({ queryKey: ['owner', 'wallets'] })
        void qc.invalidateQueries({ queryKey: ['owner', 'payout-balance'] })
        if (!alertsOn.current) return
        const e = (data ?? {}) as PayoutEvent
        const amount = formatMoney({ amount: e.amountMinor ?? 0, currency: e.currency ?? 'NGN', currencyCode: e.currency ?? 'NGN' })
        toast(ev.text(amount, e), ev.tone)
      }),
    )
    return () => unsubs.forEach((u) => u())
  }, [enabled, qc, toast])
}
