import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { ApiError } from '@servd/core'
import type { MenuPreviewView } from './types'

export const menuPreviewKeys = {
  preview: (token: string) => ['guest', 'menu-preview', token] as const,
}

/**
 * Load an owner menu-preview by its signed token (public + read-only; the token is the credential).
 * Plain TanStack Query — no hand-rolled effect/fetch. Failures are classified for the screen:
 *  - `invalid`: the link is bad/expired/forged (the backend answers one anti-enumeration 403), or the
 *    previewed menu was deleted after the link was made (404) → "open a fresh link";
 *  - anything else is a network/server problem → retryable.
 */
export function useMenuPreview(token: string | undefined) {
  const query = useQuery({
    queryKey: menuPreviewKeys.preview(token ?? ''),
    queryFn: () => apiClient.get<MenuPreviewView>(EP.GUEST_MENU_PREVIEW(token ?? ''), { skipAuth: true }),
    enabled: Boolean(token),
    // A bad link will never become good: don't retry it. Real network blips still retry.
    retry: (count, err) => !(err instanceof ApiError && (err.isForbidden() || err.isNotFound())) && count < 2,
    staleTime: 60 * 1000,
  })
  const err = query.error
  const invalid = err instanceof ApiError && (err.isForbidden() || err.isNotFound() || err.status === 404)
  return { ...query, invalid }
}
