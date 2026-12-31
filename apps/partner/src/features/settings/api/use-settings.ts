import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { Device, PartnerView, SecurityStatus, TotpEnabled, TotpEnrol } from '../../../api/types'

export const settingsKeys = {
  security: ['partner', 'security'] as const,
  devices: ['partner', 'devices'] as const,
}

/** Update the partner's own profile (name, work, legal name, phone, address). */
export function useUpdateProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { name: string; workDescription: string; legalName: string; phone: string; address: string }) =>
      apiClient.patch<PartnerView>(EP.PARTNER_PROFILE, body),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['partner', 'me'] }),
  })
}

/** Set the partner's logo (the upload flow stores the object, then sends its URL here). */
export function useSetLogo() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (logoUrl: string) => apiClient.put<PartnerView>(EP.PARTNER_LOGO, { logoUrl }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['partner', 'me'] }),
  })
}

/** The Security tab status: 2FA on/off + login-alerts preference. */
export function useSecurity() {
  return useQuery({
    queryKey: settingsKeys.security,
    queryFn: () => apiClient.get<SecurityStatus>(EP.PARTNER_SECURITY),
  })
}

/** Begin 2FA enrolment: stages a secret and returns it + the provisioning URI (render as a QR). */
export function useEnrolTotp() {
  return useMutation({ mutationFn: () => apiClient.post<TotpEnrol>(EP.PARTNER_2FA_ENROL, {}) })
}

/** Confirm 2FA with a code from the authenticator app → returns the one-time backup codes. */
export function useVerifyTotp() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => apiClient.post<TotpEnabled>(EP.PARTNER_2FA_VERIFY, { code }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: settingsKeys.security }),
  })
}

/** Turn 2FA off (requires a current code or backup code). */
export function useDisableTotp() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => apiClient.post<Record<string, never>>(EP.PARTNER_2FA_DISABLE, { code }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: settingsKeys.security }),
  })
}

/** Toggle new-device login alerts. */
export function useSetLoginAlerts() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (enabled: boolean) => apiClient.put<SecurityStatus>(EP.PARTNER_LOGIN_ALERTS, { enabled }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: settingsKeys.security }),
  })
}

/** The signed-in devices list. */
export function useDevices() {
  return useQuery({
    queryKey: settingsKeys.devices,
    queryFn: () => apiClient.get<Device[]>(EP.PARTNER_DEVICES),
  })
}

/** Sign out one device. */
export function useSignOutDevice() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete<Record<string, never>>(EP.PARTNER_DEVICE(id)),
    onSuccess: () => void qc.invalidateQueries({ queryKey: settingsKeys.devices }),
  })
}

/** Sign out every device except this one. */
export function useSignOutOtherDevices() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post<Record<string, never>>(EP.PARTNER_DEVICES_SIGN_OUT_OTHERS, {}),
    onSuccess: () => void qc.invalidateQueries({ queryKey: settingsKeys.devices }),
  })
}

/** Close the partner account. */
export function useCloseAccount() {
  return useMutation({ mutationFn: () => apiClient.post<Record<string, never>>(EP.PARTNER_CLOSE, {}) })
}
