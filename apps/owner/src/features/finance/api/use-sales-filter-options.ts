import { useQueries, useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'

interface GroupRow {
  id: string
  name: string
}
interface ItemRow {
  id: string
  name: string
}

/** Every menu item across the business's menu groups, for the Filters › Menu items pane. Loaded only when
 * `enabled` (the panel is open) so the Finance page doesn't fan out N requests on load. */
export function useAllMenuItems(enabled: boolean) {
  const groupsQ = useQuery({
    queryKey: ['owner', 'menu-groups'] as const,
    queryFn: () => apiClient.get<GroupRow[]>(EP.OWNER_MENU_GROUPS),
    enabled,
    staleTime: 2 * 60 * 1000,
  })
  const groups = groupsQ.data ?? []
  const itemQs = useQueries({
    queries: groups.map((g) => ({
      queryKey: ['owner', 'menu-groups', g.id, 'items'] as const,
      queryFn: () => apiClient.get<ItemRow[]>(EP.OWNER_MENU_GROUP_ITEMS(g.id)),
      staleTime: 2 * 60 * 1000,
    })),
  })
  const seen = new Set<string>()
  const items: ItemRow[] = []
  for (const q of itemQs) {
    for (const it of q.data ?? []) {
      if (!seen.has(it.id)) {
        seen.add(it.id)
        items.push({ id: it.id, name: it.name })
      }
    }
  }
  items.sort((a, b) => a.name.localeCompare(b.name))
  return { items, isLoading: groupsQ.isLoading || itemQs.some((q) => q.isLoading) }
}
