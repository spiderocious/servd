import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { MenuItemView } from '../types/menu'
import { menuKeys } from './use-menu-group'

/** Dish bulk actions (`POST /owner/item-bulk`). */
export type ItemBulkRequest =
  | { action: 'duplicate'; ids: string[] }
  | { action: 'delete'; ids: string[] }
  | { action: 'status'; ids: string[]; payload: { status: MenuItemView['status'] } }
  | { action: 'move-category'; ids: string[]; payload: { categoryId: string } }

export interface ItemBulkRow {
  id: string
  ok: boolean
  code?: string
  message?: string
}

export interface ItemBulkResult {
  action: ItemBulkRequest['action']
  total: number
  succeeded: number
  failed: number
  results: ItemBulkRow[]
}

/** One request, one audit entry, per-dish results. Failed dishes are listed so the UI keeps them
 * selected. The dish list (and the Menus list counts, which share the key) refetch afterwards. */
export function useBulkItems(groupId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (req: ItemBulkRequest) => apiClient.post<ItemBulkResult>(EP.OWNER_ITEMS_BULK, req),
    onSettled: () => void qc.invalidateQueries({ queryKey: menuKeys.items(groupId) }),
  })
}
