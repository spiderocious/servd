import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { EP_ADMIN } from '../../../api/endpoints'
import type { LoginStartReq, LoginVerifyReq, SessionView } from '../../../api/types'

/**
 * Admin OTP auth mutations. `login` starts the OTP (public), `verify` exchanges the code for a
 * session token + operator. Both pass `skipAuth` — they run before any admin token exists.
 */

export function useAdminLogin() {
  return useMutation({
    mutationFn: (req: LoginStartReq) =>
      apiClient.post<Record<string, never>>(EP_ADMIN.AUTH_LOGIN, req, { skipAuth: true }),
  })
}

export function useAdminVerify() {
  return useMutation({
    mutationFn: (req: LoginVerifyReq) =>
      apiClient.post<SessionView>(EP_ADMIN.AUTH_VERIFY, req, { skipAuth: true }),
  })
}
