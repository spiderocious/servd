import { keepPreviousData, useIsMutating, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { OwnerArea, OwnerBranch, OwnerTable, SlugCheck, TableInput, TableQrInfo, TableUpdate } from '../types/tables'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

/** Owner tables-list filter (note-2 #30), applied by the backend (?status=&area=). `null`/`undefined`
 * on a field means "no filter on that dimension". */
export interface TablesFilter {
  status?: 'active' | 'paused' | 'inactive' | null
  areaId?: string | null
}

export interface TablesPageArgs extends TablesFilter {
  /** Search over the table label or its area name (server-side). */
  q?: string
  page: number
  pageSize: 10 | 25 | 50
}

/** One numbered page of the owner list (`GET /owner/tables?page=`), with the total across all pages. */
export interface TablesPage {
  tables: OwnerTable[]
  total: number
  page: number
  pageSize: number
}

export const tablesKeys = {
  /** A numbered page. Under the `tablesPrefix`, so every mutation's invalidation refreshes it too. */
  page: (a: TablesPageArgs) => ['owner', 'tables', 'page', a.status ?? 'all', a.areaId ?? 'all', a.q ?? '', a.page, a.pageSize] as const,
  // The filter is part of the key so each status/area combination caches + refetches independently.
  tables: (f: TablesFilter = {}) =>
    ['owner', 'tables', f.status ?? 'all', f.areaId ?? 'all'] as const,
  // Prefix for invalidating EVERY filter variant at once (after a mutation) — any filtered list
  // refetches, not just the unfiltered one.
  tablesPrefix: () => ['owner', 'tables'] as const,
  /** One table (with `menuGroupIds`) — the details modal. */
  detail: (id: string) => ['owner', 'tables', 'detail', id] as const,
  /** A table's QR link. */
  qr: (id: string) => ['owner', 'tables', id, 'qr'] as const,
  slugCheck: (slug: string, excludeId: string | null) => ['owner', 'tables', 'slug-check', slug, excludeId ?? ''] as const,
  menuGroups: () => ['owner', 'menu-groups'] as const,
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

/** The paged, server-filtered owner list (C-02). The previous page stays on screen while the next loads. */
export function useTablesPage(a: TablesPageArgs) {
  return useQuery({
    queryKey: tablesKeys.page(a),
    queryFn: () => {
      const qs = new URLSearchParams({ page: String(a.page), pageSize: String(a.pageSize) })
      if (a.status) qs.set('status', a.status)
      if (a.areaId) qs.set('area', a.areaId)
      if (a.q?.trim()) qs.set('q', a.q.trim())
      return apiClient.get<TablesPage>(`${EP.OWNER_TABLES}?${qs.toString()}`)
    },
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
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

/* ── Single table, QR, slug, menu groups (note-2 #42) ────────────────────────────────────────── */

/** One table with its pinned `menuGroupIds` (only the single-table GET returns them). */
export function useTable(id: string | null) {
  return useQuery({
    queryKey: tablesKeys.detail(id ?? ''),
    queryFn: () => apiClient.get<OwnerTable>(EP.OWNER_TABLE(id ?? '')),
    enabled: id !== null && id !== '',
    // Always refetch on open: the details editor seeds its autosaving draft from this once, so it must
    // never start from a cached copy that predates the owner's last edit.
    staleTime: 0,
  })
}

/** The table's QR short link (`url` uses the custom slug when it has one). */
export function useTableQr(id: string | null) {
  return useQuery({
    queryKey: tablesKeys.qr(id ?? ''),
    queryFn: () => apiClient.get<TableQrInfo>(EP.OWNER_TABLE_QR(id ?? '')),
    enabled: id !== null && id !== '',
    staleTime: 30 * 1000,
  })
}

/** Is this table link free? Runs only for a non-empty slug; `excludeId` lets a table keep its own. The
 * server is the authority (shape, reserved words, other tables, real QR codes). */
export function useSlugCheck(slug: string, excludeId: string | null) {
  return useQuery({
    queryKey: tablesKeys.slugCheck(slug, excludeId),
    queryFn: () => {
      const qs = new URLSearchParams({ slug })
      if (excludeId) qs.set('exclude', excludeId)
      return apiClient.get<SlugCheck>(`${EP.OWNER_TABLE_SLUG_CHECK}?${qs.toString()}`)
    },
    enabled: slug !== '',
    retry: false,
    staleTime: 30 * 1000,
  })
}

/** Non-hook form of the availability check, for picking a free default link while creating a table. */
export function checkSlug(slug: string): Promise<SlugCheck> {
  return apiClient.get<SlugCheck>(`${EP.OWNER_TABLE_SLUG_CHECK}?${new URLSearchParams({ slug }).toString()}`)
}

/** The business's menu groups, as the table form needs them: which exist, when they show, are they live.
 * Same endpoint + cache key as the menu feature, so the two share one cache entry (coordination through
 * the query cache, not an import). */
export interface TableMenuGroup {
  id: string
  name: string
  live: boolean
  /** JSON-encoded schedule array; `"[]"` = always shown. */
  schedule: string
}

export function useTableMenuGroups() {
  return useQuery({
    queryKey: tablesKeys.menuGroups(),
    queryFn: () => apiClient.get<TableMenuGroup[]>(EP.OWNER_MENU_GROUPS),
    staleTime: 2 * 60 * 1000,
  })
}

/** The key shared by the details modal's save mutations, so a reopened modal can wait for them to land. */
export const TABLE_SAVE_KEY = ['owner', 'tables', 'save'] as const

/** Edit a table. The server replaces only what is sent (`undefined` = unchanged; `slug: ''` clears it). */
export function useUpdateTable() {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: TABLE_SAVE_KEY,
    mutationFn: ({ id, patch }: { id: string; patch: TableUpdate }) =>
      apiClient.patch<OwnerTable>(EP.OWNER_TABLE(id), patch),
    onSuccess: (_t, { id }) => {
      void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() })
      void qc.invalidateQueries({ queryKey: tablesKeys.qr(id) })
    },
  })
}

/** Replace the menu groups a table shows. */
export function useSetTableMenuGroups() {
  const qc = useQueryClient()
  return useMutation({
    mutationKey: TABLE_SAVE_KEY,
    mutationFn: ({ id, menuGroupIds }: { id: string; menuGroupIds: string[] }) =>
      apiClient.patch<unknown>(EP.OWNER_TABLE_MENU_GROUPS(id), { menuGroupIds }),
    onSuccess: (_r, { id }) => {
      void qc.invalidateQueries({ queryKey: tablesKeys.detail(id) })
      void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() })
    },
  })
}

/** Pause/resume one table by id (the details modal's "Accept orders" switch / Pause button). */
export function useSetTablePaused() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, paused }: { id: string; paused: boolean }) =>
      apiClient.post<OwnerTable>(paused ? EP.OWNER_TABLE_PAUSE(id) : EP.OWNER_TABLE_RESUME(id), {}),
    onSuccess: (_t, { id }) => {
      void qc.invalidateQueries({ queryKey: tablesKeys.detail(id) })
      void qc.invalidateQueries({ queryKey: tablesKeys.tablesPrefix() })
    },
  })
}

/** How many table saves (edits / menu-group changes) are in flight right now. */
export function usePendingTableSaves(): number {
  return useIsMutating({ mutationKey: TABLE_SAVE_KEY })
}
