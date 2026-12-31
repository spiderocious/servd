import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { PayoutAccount, PayoutBalance, PayoutRow, PinStatus, ResolvedAccount } from '../../../api/types'

export const payoutKeys = {
  balance: ['partner', 'payout-balance'] as const,
  list: ['partner', 'payouts'] as const,
  accounts: ['partner', 'payout-accounts'] as const,
  pin: ['partner', 'payout-pin'] as const,
}

export function usePayoutBalance() {
  return useQuery({
    queryKey: payoutKeys.balance,
    queryFn: () => apiClient.get<PayoutBalance>(EP.PARTNER_PAYOUT_BALANCE),
  })
}

export function usePayouts() {
  return useQuery({
    queryKey: payoutKeys.list,
    queryFn: () => apiClient.get<PayoutRow[]>(EP.PARTNER_PAYOUTS),
  })
}

export function usePayoutAccounts() {
  return useQuery({
    queryKey: payoutKeys.accounts,
    queryFn: () => apiClient.get<PayoutAccount[]>(EP.PARTNER_PAYOUT_ACCOUNTS),
  })
}

export function usePinStatus() {
  return useQuery({
    queryKey: payoutKeys.pin,
    queryFn: () => apiClient.get<PinStatus>(EP.PARTNER_PAYOUT_PIN),
  })
}

export function useRequestPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { amountMinor: number; accountId?: string; pin: string }) =>
      apiClient.post<PayoutRow>(EP.PARTNER_PAYOUTS, body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: payoutKeys.list })
      void qc.invalidateQueries({ queryKey: payoutKeys.balance })
    },
  })
}

export function useResolveAccount() {
  return useMutation({
    mutationFn: (body: { bankCode: string; accountNumber: string }) =>
      apiClient.post<ResolvedAccount>(EP.PARTNER_RESOLVE_ACCOUNT, body),
  })
}

export function useAddAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { bankCode: string; accountNumber: string }) =>
      apiClient.post<PayoutAccount>(EP.PARTNER_PAYOUT_ACCOUNTS, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: payoutKeys.accounts }),
  })
}

export function useSetDefaultAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.patch<null>(EP.PARTNER_PAYOUT_ACCOUNT_DEFAULT(id), {}),
    onSuccess: () => void qc.invalidateQueries({ queryKey: payoutKeys.accounts }),
  })
}

export function useSetPin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (newPin: string) => apiClient.put<PinStatus>(EP.PARTNER_PAYOUT_PIN, { newPin }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: payoutKeys.pin }),
  })
}

export interface AutoPayout {
  enabled: boolean
  frequency: 'daily' | 'weekly' | 'monthly'
  minAmount: import('@servd/core').Money
  alertsEnabled: boolean
}

export function useAutoPayout() {
  return useQuery({
    queryKey: ['partner', 'auto-payout'] as const,
    queryFn: () => apiClient.get<AutoPayout>(EP.PARTNER_AUTO_PAYOUT),
  })
}

export function useSetAutoPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { enabled: boolean; frequency: 'daily' | 'weekly' | 'monthly'; minAmountMinor: number; alertsEnabled: boolean }) =>
      apiClient.put<AutoPayout>(EP.PARTNER_AUTO_PAYOUT, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['partner', 'auto-payout'] }),
  })
}
