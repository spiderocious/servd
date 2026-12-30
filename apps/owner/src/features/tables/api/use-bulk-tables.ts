import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { tablesKeys } from './use-tables'
import type { OwnerTable } from '../types/tables'

export type BulkOp =
  | { kind: 'pause'; tables: ReadonlyArray<OwnerTable> }
  | { kind: 'delete'; tables: ReadonlyArray<OwnerTable> }
  | { kind: 'area'; tables: ReadonlyArray<OwnerTable>; areaId: string | null }
  | { kind: 'menuGroups'; tables: ReadonlyArray<OwnerTable>; menuGroupIds: string[] }

export interface BulkResult {
  ok: number
  failed: number
}

function run(op: BulkOp, t: OwnerTable): Promise<unknown> {
  switch (op.kind) {
    case 'pause':
      // Already-paused tables are left alone (the pause endpoint is not idempotent-safe to assume).
      return t.status === 'paused' ? Promise.resolve() : apiClient.post(EP.OWNER_TABLE_PAUSE(t.id), {})
    case 'delete':
      return apiClient.delete(EP.OWNER_TABLE(t.id))
    case 'area':
      return apiClient.patch(EP.OWNER_TABLE(t.id), { areaId: op.areaId })
    case 'menuGroups':
      return apiClient.patch(EP.OWNER_TABLE_MENU_GROUPS(t.id), { menuGroupIds: op.menuGroupIds })
  }
}

/** Runs one action over many tables with the existing per-table endpoints (there are no bulk endpoints) and
 * reports how many succeeded / failed, so a partial failure is surfaced instead of hidden. */
export function useBulkTables() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (op: BulkOp): Promise<BulkResult> => {
      const results = await Promise.allSettled(op.tables.map((t) => run(op, t)))
      const failed = results.filter((r) => r.status === 'rejected').length
      return { ok: results.length - failed, failed }
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}
