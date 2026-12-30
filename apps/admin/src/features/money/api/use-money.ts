import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import type { Money } from '@servd/core'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'
import type { AdminPayoutRetryReq, AdminRefundReq } from '../../../api/types'

/* ── Wallet console (sprint 015) ───────────────────────────────────────────────────────────────── */

export interface WalletView {
  id: string
  accountNo: string
  ownerType: string
  ownerId: string | null
  kind: string
  type: string
  balance: Money
  status: string
  band: string
  createdAt: string
}

export interface PlatformOverview {
  wallets: WalletView[]
}

export interface FeedEntry {
  lineId: string
  journalId: string
  journalKind: string
  direction: string
  amount: Money
  memo: string | null
  orderId: string | null
  paymentId: string | null
  createdAt: string
}

export interface WalletDetail {
  wallet: WalletView
  feed: FeedEntry[]
}

export const walletKeys = {
  overview: () => ['admin', 'money', 'overview'] as const,
  wallet: (accountNo: string) => ['admin', 'money', 'wallet', accountNo] as const,
}

/** Servd's own balances — the admin money overview (fee_revenue, tax_held, subscriptions, clearing, …). */
export function usePlatformOverview() {
  return useQuery({
    queryKey: walletKeys.overview(),
    queryFn: () => apiClient.get<PlatformOverview>(EP_ADMIN.MONEY_OVERVIEW),
    staleTime: 30 * 1000,
  })
}

/** A single wallet by its 10-digit account number + its recent movement feed. Only runs once a full
 * 10-digit number is entered, so a half-typed lookup doesn't hammer the API. */
export function useWalletDetail(accountNo: string) {
  const ready = /^\d{10}$/.test(accountNo)
  return useQuery({
    queryKey: walletKeys.wallet(accountNo),
    queryFn: () => apiClient.get<WalletDetail>(EP_ADMIN.MONEY_WALLET(accountNo)),
    enabled: ready,
    retry: false,
    staleTime: 10 * 1000,
  })
}

/** Top up a wallet from platform_funding — a balanced, audited adjustment. Idempotency-Key per action
 * (it moves money). Invalidates the overview + that wallet's feed on success. */
export function useTopUpWallet() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: { accountNo: string; amountMinor: number; reason: string }) =>
      apiClient.post<WalletView>(EP_ADMIN.MONEY_TOP_UP, req, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: (_data, vars) => {
      toast('Wallet topped up', 'success')
      qc.invalidateQueries({ queryKey: walletKeys.overview() })
      qc.invalidateQueries({ queryKey: walletKeys.wallet(vars.accountNo) })
    },
    onError: () => toast("Couldn't top up the wallet", 'error'),
  })
}

/** Freeze / unfreeze a wallet (stops new movements in or out). */
export function useFreezeWallet() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (vars: { accountNo: string; frozen: boolean }) =>
      apiClient.post<WalletView>(EP_ADMIN.MONEY_WALLET_FREEZE(vars.accountNo), { frozen: vars.frozen }),
    onSuccess: (_data, vars) => {
      toast(vars.frozen ? 'Wallet frozen' : 'Wallet unfrozen', 'success')
      qc.invalidateQueries({ queryKey: walletKeys.overview() })
      qc.invalidateQueries({ queryKey: walletKeys.wallet(vars.accountNo) })
    },
    onError: () => toast("Couldn't update the wallet", 'error'),
  })
}

/**
 * Money-ops mutations. Both carry an Idempotency-Key (fresh per action) because they move money — a
 * retry of the same action must not double-charge. Toasts on success/failure.
 */

export function useIssueRefund() {
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: AdminRefundReq) =>
      apiClient.post(EP_ADMIN.MONEY_REFUND, req, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => toast('Refund issued', 'success'),
    onError: () => toast("Couldn't issue the refund", 'error'),
  })
}

export function useRetryPayout() {
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: AdminPayoutRetryReq) =>
      apiClient.post(EP_ADMIN.MONEY_PAYOUT_RETRY, req, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => toast('Payout retry queued', 'success'),
    onError: () => toast("Couldn't retry the payout", 'error'),
  })
}
