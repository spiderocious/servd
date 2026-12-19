import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type {
  BackupCodesView,
  ChangePasswordInput,
  DeleteBusinessInput,
  SessionView,
  TotpEnrolView,
  TwoFactorView,
} from '../types/account'

export const accountKeys = {
  twoFactor: () => ['owner', 'account', '2fa'] as const,
  sessions: () => ['owner', 'account', 'sessions'] as const,
}

/* ── Password ──────────────────────────────────────────────────────────────────────────────────── */

/** POST /owner/account/password. High-stakes, low-frequency — non-optimistic, no cache to touch. */
export function useChangePassword() {
  return useMutation({
    mutationFn: (input: ChangePasswordInput) =>
      apiClient.post<Record<string, never>>(EP.OWNER_ACCOUNT_PASSWORD, input),
  })
}

/* ── Two-step verification (TOTP) ──────────────────────────────────────────────────────────────── */

export function useTwoFactor() {
  return useQuery({
    queryKey: accountKeys.twoFactor(),
    queryFn: () => apiClient.get<TwoFactorView>(EP.OWNER_ACCOUNT_2FA_TOTP),
    staleTime: 2 * 60 * 1000,
  })
}

/** Begins enrolment: returns the secret + otpauth URI to show as a QR. Not active until verify. */
export function useEnrolTotp() {
  return useMutation({
    mutationFn: () => apiClient.post<TotpEnrolView>(EP.OWNER_ACCOUNT_2FA_TOTP_ENROL, {}),
  })
}

/**
 * Confirms the 6-digit code and activates TOTP. The backup codes come back HERE, once — the caller
 * must surface them before they are gone. Refreshes the 2FA state cache on success.
 */
export function useVerifyTotp() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (code: string) =>
      apiClient.post<BackupCodesView>(EP.OWNER_ACCOUNT_2FA_TOTP_VERIFY, { code }),
    onSuccess: (res) => qc.setQueryData(accountKeys.twoFactor(), res.twoFactor),
  })
}

export function useDisableTotp() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post<TwoFactorView>(EP.OWNER_ACCOUNT_2FA_TOTP_DISABLE, {}),
    onSuccess: (view) => qc.setQueryData(accountKeys.twoFactor(), view),
  })
}

/** Regenerates backup codes (invalidates the old set). Returns the new codes once. */
export function useRegenerateBackupCodes() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post<BackupCodesView>(EP.OWNER_ACCOUNT_2FA_BACKUP_CODES, {}),
    onSuccess: (res) => qc.setQueryData(accountKeys.twoFactor(), res.twoFactor),
  })
}

/* ── Signed-in sessions ────────────────────────────────────────────────────────────────────────── */

export function useSessions() {
  return useQuery({
    queryKey: accountKeys.sessions(),
    queryFn: () => apiClient.get<SessionView[]>(EP.OWNER_ACCOUNT_SESSIONS),
    staleTime: 60 * 1000,
  })
}

/** Revoke one session (never the current one). Non-optimistic — refetch the list on success. */
export function useRevokeSession() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (sessionId: string) =>
      apiClient.delete<Record<string, never>>(EP.OWNER_ACCOUNT_SESSION(sessionId)),
    onSuccess: () => void qc.invalidateQueries({ queryKey: accountKeys.sessions() }),
  })
}

/** Sign out of every session but the current one. */
export function useRevokeOtherSessions() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () =>
      apiClient.post<Record<string, never>>(EP.OWNER_ACCOUNT_SESSIONS_REVOKE_OTHERS, {}),
    onSuccess: () => void qc.invalidateQueries({ queryKey: accountKeys.sessions() }),
  })
}

/* ── Delete restaurant (soft) ──────────────────────────────────────────────────────────────────── */

/**
 * DELETE /owner/business — owner-only soft close. On success the backend revokes every session, so
 * the caller signs out and bounces to login. The confirm-name mismatch arrives as an ApiError with
 * `fields.confirmName`, surfaced on the confirm input.
 */
export function useDeleteBusiness() {
  return useMutation({
    mutationFn: (input: DeleteBusinessInput) =>
      apiClient.delete<Record<string, never>>(EP.OWNER_BUSINESS, input),
  })
}
