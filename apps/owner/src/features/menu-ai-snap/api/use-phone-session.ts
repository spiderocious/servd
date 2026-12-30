import { useMutation, useQuery } from '@tanstack/react-query'
import { apiClient, EP, uploadToPresignedTarget } from '@servd/api'
import type { PresignView } from '@servd/api'

export interface PhoneSession {
  token: string
  /** What the QR encodes: the phone page URL. */
  url: string
  expiresIn: number
  photos: string[]
  connected: boolean
}

/** Owner side: start a phone session (returns the link to show as a QR). */
export function useCreatePhoneSession() {
  return useMutation({
    // With a draft id, photos the phone sends land IN the owner's draft job (one page list for desktop + phone).
    mutationFn: (draftId?: string | null) => apiClient.post<PhoneSession>(EP.OWNER_AISNAP_PHONE_SESSIONS, draftId ? { draftId } : {}),
  })
}

/** Owner side: poll the session for photos the phone has added. */
export function usePhoneSession(token: string | undefined) {
  return useQuery({
    queryKey: ['owner', 'aisnap', 'phone-session', token] as const,
    queryFn: () => apiClient.get<PhoneSession>(EP.OWNER_AISNAP_PHONE_SESSION(token as string)),
    enabled: Boolean(token),
    refetchInterval: 2000,
  })
}

/* ── Phone side (public, token-authorised — no login) ───────────────────────────────────────── */

export async function phoneHello(token: string): Promise<{ photos: number; max: number }> {
  const res = await apiClient.get<{ photos: number; max: number }>(EP.SNAP_PHONE(token), { skipAuth: true })
  if (!res) throw new Error('This link has expired.')
  return res
}

/** Uploads one photo from the phone: presign → PUT → register it on the session. Resolves with its URL. */
export async function phoneUpload(token: string, file: File): Promise<string> {
  const presign = await apiClient.post<PresignView>(
    EP.SNAP_PHONE_PRESIGN(token),
    { contentType: file.type || 'image/jpeg', filename: file.name },
    { skipAuth: true },
  )
  if (!presign) throw new Error('Could not start the upload.')
  await uploadToPresignedTarget(file, presign)
  await apiClient.post(EP.SNAP_PHONE_PHOTOS(token), { url: presign.publicUrl }, { skipAuth: true })
  return presign.publicUrl
}
