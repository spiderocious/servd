import { useMutation } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { SessionView } from '../../../api/types'

/** Start partner login: email → OTP email. Public (skipAuth). */
export function useRequestOTP() {
  return useMutation({
    mutationFn: (email: string) =>
      apiClient.post<Record<string, never>>(EP.PARTNER_LOGIN_START, { email }, { skipAuth: true }),
  })
}

/** Verify the OTP → a partner session (token + partner). Public (skipAuth). */
export function useVerifyOTP() {
  return useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) =>
      apiClient.post<SessionView>(EP.PARTNER_LOGIN_VERIFY, { email, code }, { skipAuth: true }),
  })
}
