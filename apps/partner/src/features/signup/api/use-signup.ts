import { useMutation } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { PartnerView, ResolvedAccount, SessionView } from '../../../api/types'

/** Create a partner account. The backend also sends the login OTP, so the next step is verify. */
export function useSignUp() {
  return useMutation({
    mutationFn: (body: { email: string; name: string; workDescription: string }) =>
      apiClient.post<PartnerView>(EP.PARTNER_SIGNUP, body, { skipAuth: true }),
  })
}

/** Verify the signup OTP → returns a session (token + partner), which signs them in. */
export function useVerifySignup() {
  return useMutation({
    mutationFn: (body: { email: string; code: string }) =>
      apiClient.post<SessionView>(EP.PARTNER_LOGIN_VERIFY, body, { skipAuth: true }),
  })
}

/** Resend the signup OTP. */
export function useResendSignup() {
  return useMutation({
    mutationFn: (email: string) =>
      apiClient.post<Record<string, never>>(EP.PARTNER_LOGIN_START, { email }, { skipAuth: true }),
  })
}

/** Save the work details (step 3) onto the now-signed-in partner. */
export function useSaveWork() {
  return useMutation({
    mutationFn: (body: { name: string; workDescription: string; legalName: string; phone: string; address: string }) =>
      apiClient.patch<PartnerView>(EP.PARTNER_PROFILE, body),
  })
}

/** Resolve a bank account to confirm the account name (step 4). */
export function useResolveSignupAccount() {
  return useMutation({
    mutationFn: (body: { bankCode: string; accountNumber: string }) =>
      apiClient.post<ResolvedAccount>(EP.PARTNER_RESOLVE_ACCOUNT, body),
  })
}

/** Add the resolved bank account as the partner's payout account (step 4). */
export function useAddSignupAccount() {
  return useMutation({
    mutationFn: (body: { bankCode: string; accountNumber: string; accountName: string }) =>
      apiClient.post<Record<string, unknown>>(EP.PARTNER_PAYOUT_ACCOUNTS, body),
  })
}
