import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { menuListKeys } from './use-menu-list'

/** Menu bulk actions (`POST /owner/menu-group-bulk`). */
export type GroupBulkAction = 'publish' | 'unpublish' | 'delete'

export interface GroupBulkRow {
  id: string
  ok: boolean
  code?: string
  message?: string
}

export interface GroupBulkResult {
  action: GroupBulkAction
  total: number
  succeeded: number
  failed: number
  results: GroupBulkRow[]
}

/** One request, one audit entry, per-menu results; failed menus stay selected. */
export function useBulkGroups() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (req: { action: GroupBulkAction; ids: string[] }) =>
      apiClient.post<GroupBulkResult>(EP.OWNER_MENU_GROUPS_BULK, req),
    onSettled: () => void qc.invalidateQueries({ queryKey: menuListKeys.groups() }),
  })
}
