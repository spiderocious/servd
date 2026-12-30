import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { tablesKeys } from './use-tables'

export type BulkAction = 'pause' | 'resume' | 'delete' | 'move-area' | 'menu-groups'

/** Which tables a bulk action targets: explicit ids, or every table matching the current search + filters
 * ("Select all N tables" — sent as a flag + the filters, never a giant id list; the server re-evaluates them). */
export type BulkTarget =
  | { ids: ReadonlyArray<string> }
  | { all: true; filters: { status?: string; area?: string; q?: string } }

export interface BulkRequest {
  action: BulkAction
  target: BulkTarget
  payload?: { areaId?: string | null; menuGroupIds?: string[] }
}

export interface BulkItem {
  tableId: string
  ok: boolean
  code?: string
  message?: string
}

export interface BulkResult {
  action: BulkAction
  total: number
  succeeded: number
  failed: number
  results: BulkItem[]
}

/** One request, one audit entry, per-table results (`POST /owner/table-bulk`). Failed tables stay selected. */
export function useBulkTables() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (req: BulkRequest) =>
      apiClient.post<BulkResult>(EP.OWNER_TABLES_BULK, {
        action: req.action,
        ...('ids' in req.target ? { ids: req.target.ids } : { all: true, filters: req.target.filters }),
        ...(req.payload ? { payload: req.payload } : {}),
      }),
    onSettled: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}
