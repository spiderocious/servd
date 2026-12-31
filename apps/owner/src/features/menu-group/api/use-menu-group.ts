import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { MenuCategory, MenuGroup, MenuItemInput, MenuItemView } from '../types/menu'
import { itemToInput } from '../types/menu'

/* ── Query keys ──────────────────────────────────────────────────────────────────────────────── */

export const menuKeys = {
  groups: () => ['owner', 'menu-groups'] as const,
  items: (groupId: string) => ['owner', 'menu-groups', groupId, 'items'] as const,
  categories: (groupId: string) => ['owner', 'menu-groups', groupId, 'categories'] as const,
}

/* ── Queries ─────────────────────────────────────────────────────────────────────────────────── */

/** All menu groups — used to resolve the one under view by id (the backend has no single-group GET
 * the old screen trusted for `live`/`schedule`, so it reads the list and finds the id). Lists are
 * medium-volatility → 2-minute stale window. */
export function useMenuGroups() {
  return useQuery({
    queryKey: menuKeys.groups(),
    queryFn: () => apiClient.get<MenuGroup[]>(EP.OWNER_MENU_GROUPS),
    staleTime: 2 * 60 * 1000,
  })
}

export function useMenuItems(groupId: string) {
  return useQuery({
    queryKey: menuKeys.items(groupId),
    queryFn: () => apiClient.get<MenuItemView[]>(EP.OWNER_MENU_GROUP_ITEMS(groupId)),
    enabled: Boolean(groupId),
    staleTime: 2 * 60 * 1000,
  })
}

export function useMenuCategories(groupId: string) {
  return useQuery({
    queryKey: menuKeys.categories(groupId),
    queryFn: () => apiClient.get<MenuCategory[]>(EP.OWNER_MENU_GROUP_CATEGORIES(groupId)),
    enabled: Boolean(groupId),
    staleTime: 2 * 60 * 1000,
  })
}

/* ── Mutations ───────────────────────────────────────────────────────────────────────────────── */

/**
 * Patch a dish. The backend replaces the whole object, so we rebuild the full input from the current
 * view merged with the patch. Status/category toggles are low-risk, high-frequency → optimistic:
 * the item list is updated immediately and rolled back on error (persona rule).
 */
export function useUpdateItem(groupId: string) {
  const qc = useQueryClient()
  const key = menuKeys.items(groupId)

  return useMutation({
    mutationFn: ({ item, patch }: { item: MenuItemView; patch: Partial<MenuItemView> }) =>
      apiClient.patch<MenuItemView>(EP.OWNER_MENU_ITEM(item.id), itemToInput({ ...item, ...patch })),
    onMutate: async ({ item, patch }) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<MenuItemView[]>(key)
      qc.setQueryData<MenuItemView[]>(key, (prev) =>
        (prev ?? []).map((i) => (i.id === item.id ? { ...i, ...patch } : i)),
      )
      return { previous }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}

export function useDeleteItem(groupId: string) {
  const qc = useQueryClient()
  const key = menuKeys.items(groupId)

  return useMutation({
    mutationFn: (item: MenuItemView) => apiClient.delete(EP.OWNER_MENU_ITEM(item.id)),
    onMutate: async (item) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<MenuItemView[]>(key)
      qc.setQueryData<MenuItemView[]>(key, (prev) => (prev ?? []).filter((i) => i.id !== item.id))
      return { previous }
    },
    onError: (_err, _item, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: key }),
  })
}

export function useDuplicateItem(groupId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (item: MenuItemView) => {
      const input: MenuItemInput = { ...itemToInput(item), name: `${item.name} (copy)` }
      return apiClient.post<MenuItemView>(EP.OWNER_MENU_GROUP_ITEMS(groupId), input)
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: menuKeys.items(groupId) }),
  })
}

export function useCreateCategory(groupId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (name: string) => {
      const existing = qc.getQueryData<MenuCategory[]>(menuKeys.categories(groupId)) ?? []
      return apiClient.post<MenuCategory>(EP.OWNER_MENU_GROUP_CATEGORIES(groupId), {
        name,
        visible: true,
        sortOrder: existing.length,
      })
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: menuKeys.categories(groupId) }),
  })
}

/**
 * Rename a menu group (sprint 019 B2). The backend PATCH takes the full GroupInput, so we merge the
 * new name onto the group's existing fields (branch/color/zOrder/live/schedule) to avoid wiping them.
 * Invalidates the groups list so the header + Menus list re-render with the new name.
 */
export function useRenameGroup() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ group, name }: { group: MenuGroup; name: string }) =>
      apiClient.patch<MenuGroup>(EP.OWNER_MENU_GROUP(group.id), {
        branchId: group.branchId,
        name: name.trim(),
        color: group.color,
        zOrder: group.zOrder,
        live: group.live,
        schedule: group.schedule || '[]',
      }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: menuKeys.groups() }),
  })
}
