import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../services/api-client'
import { EP } from '../constants/endpoints'
import { ENV } from '../config/env'

/** `POST /owner/menu-preview-links` result: a long-lived signed READ-ONLY token for the guest preview. */
export interface MenuPreviewLink {
  token: string
  expiresAt: string
  /** Set for a single-menu link; absent for the all-menus link. */
  groupId?: string
}

/** The guest-app URL a preview token opens (`<guest origin>/preview/<token>`). */
export function menuPreviewUrl(token: string): string {
  return `${ENV.GUEST_BASE_URL.replace(/\/$/, '')}/preview/${encodeURIComponent(token)}`
}

export interface OpenMenuPreview {
  /**
   * Mint a preview link and open it in a new tab. Pass a menu group id to preview just that menu; omit
   * it to preview every menu of the business. The tab is opened SYNCHRONOUSLY (still inside the click,
   * so popup blockers allow it) and pointed at the URL once the link is minted; on failure the blank tab
   * is closed and `onError` runs.
   */
  open: (groupId?: string, opts?: { onError?: (err: unknown) => void }) => void
  isPending: boolean
}

export function useOpenMenuPreview(): OpenMenuPreview {
  const mint = useMutation({
    mutationFn: (groupId?: string) =>
      apiClient.post<MenuPreviewLink>(EP.OWNER_MENU_PREVIEW_LINKS, groupId ? { groupId } : {}),
  })

  function open(groupId?: string, opts?: { onError?: (err: unknown) => void }) {
    const tab = window.open('about:blank', '_blank')
    mint.mutate(groupId, {
      onSuccess: (link) => {
        if (tab) tab.location.href = menuPreviewUrl(link.token)
        else window.location.assign(menuPreviewUrl(link.token)) // popup blocked: navigate this tab
      },
      onError: (err) => {
        tab?.close()
        opts?.onError?.(err)
      },
    })
  }

  return { open, isPending: mint.isPending }
}
