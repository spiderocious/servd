import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { Bank, NameEnquiry, Payout, PayoutAccount, PayoutBalance } from '../types/payout'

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

/** Resolve a bank account to its name (name-enquiry). Not cached as a query — called imperatively
 * from the add-account form as the owner types. */
export function resolveAccount(bankCode: string, accountNumber: string): Promise<NameEnquiry> {
  return apiClient.post<NameEnquiry>(EP.OWNER_RESOLVE_ACCOUNT, { bankCode, accountNumber })
}

export function useRequestPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vars: { accountId: string; amountMinor: number }) =>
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
    mutationFn: (id: string) => apiClient.post<Payout>(EP.OWNER_PAYOUT_APPROVE(id), {}),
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

export function useAddPayoutAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vars: { bankCode: string; accountNumber: string; makeDefault: boolean }) =>
      apiClient.post<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNTS, vars),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.accounts() }),
  })
}

export function useSetDefaultAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.patch<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNT_DEFAULT(id), {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutKeys.accounts() }),
  })
}
