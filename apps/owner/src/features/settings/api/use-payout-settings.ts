import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { pinHeaders } from '../../../app/pin/use-pin-gate'
import type { AutoPayoutSetting, AddAccountChallenge, Bank, NameEnquiry, PayoutAccount, PayoutPinStatus } from '../types/payouts'

// Same query keys as the Finance payout screens, so both share one cache.
export const payoutSettingsKeys = {
  accounts: () => ['owner', 'payout-accounts'] as const,
  banks: () => ['ref', 'banks'] as const,
  pin: () => ['owner', 'payout-pin'] as const,
  auto: () => ['owner', 'auto-payout'] as const,
}

export function usePayoutAccounts() {
  return useQuery({
    queryKey: payoutSettingsKeys.accounts(),
    queryFn: () => apiClient.get<PayoutAccount[]>(EP.OWNER_PAYOUT_ACCOUNTS),
    staleTime: 60 * 1000,
  })
}

export function useBanks() {
  return useQuery({
    queryKey: payoutSettingsKeys.banks(),
    queryFn: () => apiClient.get<Bank[]>(EP.REF_BANKS, { skipAuth: true }),
    staleTime: 60 * 60 * 1000,
  })
}

/** Live name-enquiry; runs only once a bank is picked and the number is a full 10-digit NUBAN. */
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

export function useStartAddPayoutAccount() {
  return useMutation({
    mutationFn: (vars: { bankCode: string; accountNumber: string; makeDefault: boolean }) =>
      apiClient.post<AddAccountChallenge>(EP.OWNER_PAYOUT_ACCOUNTS, vars),
  })
}

export function useConfirmAddPayoutAccount() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vars: { challengeId: string; code: string }) =>
      apiClient.post<PayoutAccount>(EP.OWNER_PAYOUT_ACCOUNTS_CONFIRM, vars),
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutSettingsKeys.accounts() }),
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
    onSuccess: () => qc.invalidateQueries({ queryKey: payoutSettingsKeys.accounts() }),
  })
}

export function usePayoutPin() {
  return useQuery({
    queryKey: payoutSettingsKeys.pin(),
    queryFn: () => apiClient.get<PayoutPinStatus>(EP.OWNER_PAYOUT_PIN),
    staleTime: 60 * 1000,
  })
}

export function useSetPayoutPin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ pinRef, ...vars }: { newPin: string; pinRef?: string }) =>
      apiClient.put<PayoutPinStatus>(EP.OWNER_PAYOUT_PIN, vars, { headers: pinHeaders(pinRef) }),
    onSuccess: (view) => qc.setQueryData(payoutSettingsKeys.pin(), view),
  })
}

/** The automatic-payout scheme (GET /owner/auto-payout) — schedule, minimum, destination, on/off. */
export function useAutoPayoutSetting() {
  return useQuery({
    queryKey: payoutSettingsKeys.auto(),
    queryFn: () => apiClient.get<AutoPayoutSetting>(EP.OWNER_AUTO_PAYOUT),
    staleTime: 60 * 1000,
  })
}

export interface SaveAutoPayoutVars extends AutoPayoutSetting {
  pinRef?: string
}

/** Whole-document save of the scheme; the route needs a fresh PIN reference. */
export function useSaveAutoPayout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ pinRef, ...vars }: SaveAutoPayoutVars) =>
      apiClient.put<AutoPayoutSetting>(EP.OWNER_AUTO_PAYOUT, vars, { headers: pinHeaders(pinRef) }),
    onSuccess: (view) => qc.setQueryData(payoutSettingsKeys.auto(), view),
  })
}
