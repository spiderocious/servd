import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { OwnerArea, OwnerBranch, OwnerTable, TableInput } from '../types/tables'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const tablesKeys = {
  tables: () => ['owner', 'tables'] as const,
  areas: () => ['owner', 'business', 'areas'] as const,
  branches: () => ['owner', 'business', 'branches'] as const,
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

export function useTables() {
  return useQuery({
    queryKey: tablesKeys.tables(),
    queryFn: () => apiClient.get<OwnerTable[]>(EP.OWNER_TABLES),
    staleTime: 2 * 60 * 1000,
  })
}

/** Areas via the branch-agnostic business-areas endpoint (the owner app has no single active-branch
 * in mock mode; the business-areas list covers the "area name" lookup the table rows need). */
export function useAreas() {
  return useQuery({
    queryKey: tablesKeys.areas(),
    queryFn: () => apiClient.get<OwnerArea[]>(EP.OWNER_BUSINESS_AREAS),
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
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}

export function useCreateTable() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: TableInput) => apiClient.post<OwnerTable>(EP.OWNER_TABLES, input),
    onSuccess: () => void qc.invalidateQueries({ queryKey: tablesKeys.tables() }),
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
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}
