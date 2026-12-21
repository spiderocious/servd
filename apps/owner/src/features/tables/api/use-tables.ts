import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { OwnerArea, OwnerBranch, OwnerTable, TableInput } from '../types/tables'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

/** Owner tables-list filter (note-2 #30), applied by the backend (?status=&area=). `null`/`undefined`
 * on a field means "no filter on that dimension". */
export interface TablesFilter {
  status?: 'active' | 'paused' | 'inactive' | null
  areaId?: string | null
}

export const tablesKeys = {
  // The filter is part of the key so each status/area combination caches + refetches independently.
  tables: (f: TablesFilter = {}) =>
    ['owner', 'tables', f.status ?? 'all', f.areaId ?? 'all'] as const,
  // Prefix for invalidating EVERY filter variant at once (after a mutation) — any filtered list
  // refetches, not just the unfiltered one.
  tablesPrefix: () => ['owner', 'tables'] as const,
  areas: (branchId: string) => ['owner', 'business', 'branches', branchId, 'areas'] as const,
  branches: () => ['owner', 'business', 'branches'] as const,
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

export function useTables(filter: TablesFilter = {}) {
  return useQuery({
    queryKey: tablesKeys.tables(filter),
    queryFn: () => {
      const qs = new URLSearchParams()
      if (filter.status) qs.set('status', filter.status)
      if (filter.areaId) qs.set('area', filter.areaId)
      const q = qs.toString()
      return apiClient.get<OwnerTable[]>(q ? `${EP.OWNER_TABLES}?${q}` : EP.OWNER_TABLES)
    },
    staleTime: 2 * 60 * 1000,
  })
}

/** A branch's areas (`GET /owner/business/branches/:branchId/areas` — the backend has no business-wide
 * list). Waits for the branch id (resolved from `useBranches`), so it never fires with an empty one. */
export function useAreas(branchId: string) {
  return useQuery({
    queryKey: tablesKeys.areas(branchId),
    queryFn: () => apiClient.get<OwnerArea[]>(EP.OWNER_BUSINESS_BRANCH_AREAS(branchId)),
    enabled: branchId !== '',
    staleTime: 5 * 60 * 1000,
  })
}

/** The business's branches. Needed when creating a table: the backend requires a valid branchId, so
 * the create form resolves the default (or sole) branch from this list. */
export function useBranches() {
  return useQuery({
    queryKey: tablesKeys.branches(),
    queryFn: () => apiClient.get<OwnerBranch[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 10 * 60 * 1000,
  })
}

/* ── Mutations ───────────────────────────────────────────────────────────────────────────────── */

/** Pause/resume a table. Optimistic status flip (low-risk, high-frequency). */
export function useToggleTablePause() {
  const qc = useQueryClient()
  const key = tablesKeys.tables()
  return useMutation({
    mutationFn: (table: OwnerTable) => {
      const endpoint = table.status === 'paused' ? EP.OWNER_TABLE_RESUME(table.id) : EP.OWNER_TABLE_PAUSE(table.id)
      return apiClient.post<OwnerTable>(endpoint, {})
    },
    onMutate: async (table) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<OwnerTable[]>(key)
      const next = table.status === 'paused' ? 'active' : 'paused'
      qc.setQueryData<OwnerTable[]>(key, (prev) =>
        (prev ?? []).map((t) => (t.id === table.id ? { ...t, status: next } : t)),
      )
      return { previous }
    },
    onError: (_e, _t, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}

export function useCreateTable() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: TableInput) => apiClient.post<OwnerTable>(EP.OWNER_TABLES, input),
    onSuccess: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}

export function useDeleteTable() {
  const qc = useQueryClient()
  const key = tablesKeys.tables()
  return useMutation({
    mutationFn: (table: OwnerTable) => apiClient.delete(EP.OWNER_TABLE(table.id)),
    onMutate: async (table) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<OwnerTable[]>(key)
      qc.setQueryData<OwnerTable[]>(key, (prev) => (prev ?? []).filter((t) => t.id !== table.id))
      return { previous }
    },
    onError: (_e, _t, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() }),
  })
}
