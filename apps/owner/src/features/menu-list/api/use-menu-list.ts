import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { MenuGroup, MenuItemView } from '../../menu-group/types/menu'
import { groupToInput } from '../../menu-group/types/menu'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const menuListKeys = {
  groups: () => ['owner', 'menu-groups'] as const,
  items: (groupId: string) => ['owner', 'menu-groups', groupId, 'items'] as const,
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

export function useMenuGroupsList() {
  return useQuery({
    queryKey: menuListKeys.groups(),
    queryFn: () => apiClient.get<MenuGroup[]>(EP.OWNER_MENU_GROUPS),
    staleTime: 2 * 60 * 1000,
  })
}

/** Per-group dish lists, to show "{n} categories · {m} dishes" on each row. One query per group id,
 * keyed the same as the detail screen's item query so the cache is shared. */
export function useGroupItemCounts(groupIds: string[]) {
  const results = useQueries({
    queries: groupIds.map((id) => ({
      queryKey: menuListKeys.items(id),
      queryFn: () => apiClient.get<MenuItemView[]>(EP.OWNER_MENU_GROUP_ITEMS(id)),
      staleTime: 2 * 60 * 1000,
    })),
  })
  const byId: Record<string, { items: number; categories: number }> = {}
  groupIds.forEach((id, i) => {
    const items = results[i]?.data ?? []
    byId[id] = { items: items.length, categories: new Set(items.map((it) => it.categoryId)).size }
  })
  return byId
}

/* ── Mutations ───────────────────────────────────────────────────────────────────────────────── */

/** Toggle a group live/off. Optimistic (low-risk, high-frequency switch). */
export function useToggleGroupLive() {
  const qc = useQueryClient()
  const key = menuListKeys.groups()
  return useMutation({
    mutationFn: ({ group, live }: { group: MenuGroup; live: boolean }) =>
      apiClient.patch<MenuGroup>(EP.OWNER_MENU_GROUP(group.id), groupToInput({ ...group, live })),
    onMutate: async ({ group, live }) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<MenuGroup[]>(key)
      qc.setQueryData<MenuGroup[]>(key, (prev) =>
        (prev ?? []).map((g) => (g.id === group.id ? { ...g, live } : g)),
      )
      return { previous }
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}

export function useDeleteGroup() {
  const qc = useQueryClient()
  const key = menuListKeys.groups()
  return useMutation({
    mutationFn: (group: MenuGroup) => apiClient.delete(EP.OWNER_MENU_GROUP(group.id)),
    onMutate: async (group) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<MenuGroup[]>(key)
      qc.setQueryData<MenuGroup[]>(key, (prev) => (prev ?? []).filter((g) => g.id !== group.id))
      return { previous }
    },
    onError: (_e, _g, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}
