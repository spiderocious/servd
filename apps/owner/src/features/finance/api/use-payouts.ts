import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { pinHeaders } from '../../../app/pin/use-pin-gate'
import type { AddAccountChallenge, AutoPayout, Bank, NameEnquiry, OwnerWallets, Payout, PayoutAccount, PayoutBalance } from '../types/payout'

export const payoutKeys = {
  balance: () => ['owner', 'payout-balance'] as const,
  wallets: () => ['owner', 'wallets'] as const,
  autoPayout: () => ['owner', 'auto-payout'] as const,
  payouts: () => ['owner', 'payouts'] as const,
  accounts: () => ['owner', 'payout-accounts'] as const,
  banks: () => ['ref', 'banks'] as const,
}

export function usePayoutBalance() {
  return useQuery({
    queryKey: payoutKeys.balance(),
    queryFn: () => apiClient.get<PayoutBalance>(EP.OWNER_PAYOUT_BALANCE),
    staleTime: 60 * 1000,
  })
}

/** The restaurant's wallet balances (sprint 015): `available` (withdrawable) + `pending`
 * ("In settlement" — card money still clearing). Backs the Finance tiles honestly: `pending` is a real
 * wallet balance, not a fabricated figure. */
export function useOwnerWallets() {
  return useQuery({
    queryKey: payoutKeys.wallets(),
    queryFn: () => apiClient.get<OwnerWallets>(EP.OWNER_WALLETS),
    staleTime: 30 * 1000,
  })
}

export function usePayouts() {
  return useQuery({
    queryKey: payoutKeys.payouts(),
    queryFn: () => apiClient.get<Payout[]>(EP.OWNER_PAYOUTS),
    staleTime: 30 * 1000,
  })
}

/** The restaurant's automatic-payout setting (sprint 015 §8a). */
export function useAutoPayout() {
  return useQuery({
    queryKey: payoutKeys.autoPayout(),
    queryFn: () => apiClient.get<AutoPayout>(EP.OWNER_AUTO_PAYOUT),
    staleTime: 60 * 1000,
  })
}

export interface AutoPayoutInput {
  enabled: boolean
  accountId?: string
  minAmountMinor?: number
  time?: string
  frequency?: AutoPayout['frequency']
  weekday?: number
}

/** Toggle/configure automatic payouts (PIN-gated: pass the pinRef). Enabling needs a destination account id. */
export function useSetAutoPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ pinRef, ...vars }: AutoPayoutInput & { pinRef?: string }) =>
      apiClient.put<AutoPayout>(EP.OWNER_AUTO_PAYOUT, vars, { headers: pinHeaders(pinRef) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.autoPayout() }),
  })
}

export function usePayoutAccounts() {
  return useQuery({
    queryKey: payoutKeys.accounts(),
    queryFn: () => apiClient.get<PayoutAccount[]>(EP.OWNER_PAYOUT_ACCOUNTS),
    staleTime: 60 * 1000,
  })
}

export function useBanks() {
  return useQuery({
    queryKey: payoutKeys.banks(),
    queryFn: () => apiClient.get<Bank[]>(EP.REF_BANKS, { skipAuth: true }),
    staleTime: 60 * 60 * 1000,
  })
}

/** Live name-enquiry for the add-account form. Only runs once the bank is picked and the number is a full
 * 10-digit NUBAN; keyed on both so each combination is cached (re-typing the same number is free). */
export function useResolveAccount(bankCode: string, accountNumber: string) {
  const ready = bankCode !== '' && /^\d{10}$/.test(accountNumber)
  return useQuery({
    queryKey: ['owner', 'resolve-account', bankCode, accountNumber] as const,
    queryFn: () => apiClient.post<NameEnquiry>(EP.OWNER_RESOLVE_ACCOUNT, { bankCode, accountNumber }),
    enabled: ready,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useRequestPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ pinRef, ...vars }: { accountId: string; amountMinor: number; note?: string; pinRef?: string }) =>
      apiClient.post<Payout>(EP.OWNER_PAYOUTS, vars, { idempotencyKey: crypto.randomUUID(), headers: pinHeaders(pinRef) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: payoutKeys.payouts() })
      qc.invalidateQueries({ queryKey: payoutKeys.balance() })
    },
  })
}

export function useApprovePayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, pinRef }: { id: string; pinRef?: string }) =>
      apiClient.post<Payout>(EP.OWNER_PAYOUT_APPROVE(id), {}, { headers: pinHeaders(pinRef) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.payouts() }),
  })
}

export function useRejectPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.post<Payout>(EP.OWNER_PAYOUT_REJECT(id), {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.payouts() }),
  })
}

/** Step 1: the server re-validates bank + number with the active provider, rejects duplicates and emails
 * the owner a code. Nothing is saved until `useConfirmAddPayoutAccount` succeeds. */
export function useStartAddPayoutAccount() {
  return useMutation({
    mutationFn: (vars: { bankCode: string; accountNumber: string; makeDefault: boolean }) =>
      apiClient.post<AddAccountChallenge>(EP.OWNER_PAYOUT_ACCOUNTS, vars),
  })
}

/** Step 2: the emailed code saves the account. A wrong code rejects and saves nothing. */
export function useConfirmAddPayoutAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vars: { challengeId: string; code: string }) =>
      apiClient.post<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNTS_CONFIRM, vars),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.accounts() }),
  })
}

export function useResendAddAccountCode() {
  return useMutation({
    mutationFn: (vars: { challengeId: string }) =>
      apiClient.post<AddAccountChallenge>(EP.OWNER_PAYOUT_ACCOUNTS_RESEND, vars),
  })
}

export function useSetDefaultAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, pinRef }: { id: string; pinRef?: string }) =>
      apiClient.patch<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNT_DEFAULT(id), {}, { headers: pinHeaders(pinRef) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.accounts() }),
  })
}
