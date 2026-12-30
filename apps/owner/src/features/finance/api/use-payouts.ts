import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { AddAccountChallenge, Bank, NameEnquiry, Payout, PayoutAccount, PayoutBalance } from '../types/payout'

export const payoutKeys = {
  balance: () => ['owner', 'payout-balance'] as const,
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

export function usePayouts() {
  return useQuery({
    queryKey: payoutKeys.payouts(),
    queryFn: () => apiClient.get<Payout[]>(EP.OWNER_PAYOUTS),
    staleTime: 30 * 1000,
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

/** Whether the business has a payout PIN (same cache key as Settings › Payouts). */
export function usePayoutPinStatus() {
  return useQuery({
    queryKey: ['owner', 'payout-pin'] as const,
    queryFn: () => apiClient.get<{ isSet: boolean; changedAt: string | null }>(EP.OWNER_PAYOUT_PIN),
    staleTime: 60 * 1000,
  })
}

export function useRequestPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vars: { accountId: string; amountMinor: number; pin?: string }) =>
      apiClient.post<Payout>(EP.OWNER_PAYOUTS, vars, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: payoutKeys.payouts() })
      qc.invalidateQueries({ queryKey: payoutKeys.balance() })
    },
  })
}

export function useApprovePayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, pin }: { id: string; pin?: string }) => apiClient.post<Payout>(EP.OWNER_PAYOUT_APPROVE(id), pin ? { pin } : {}),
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
    mutationFn: (id: string) => apiClient.patch<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNT_DEFAULT(id), {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.accounts() }),
  })
}
