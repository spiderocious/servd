import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ApiError, ROUTES, resolveError } from '@servd/core'
import { Box, Center, ErrorState, Spinner, Stack, Text, useToast } from '@servd/ui'
import { useOpenMenuPreview } from '@servd/api'
import { useMenuCategories, useMenuGroups, useMenuItems } from './api/use-menu-group'
import { useDeleteItem, useDuplicateItem, useUpdateItem } from './api/use-menu-group'
import { GroupHeader } from './parts/group-header'
import { MenuGroupTools } from './parts/menu-group-tools'
import { AllItemsTable } from './parts/all-items-table'
import { CategoriesTable, deriveCategoryRows } from './parts/categories-table'
import { AddOnsEmpty } from './parts/add-ons-empty'
import { ItemEditDrawer } from './parts/item-edit-drawer'
import type { MenuItemView } from './types/menu'

type Tab = 'all' | 'categories' | 'addons'

/**
 * Owner · Menu group — the consolidated detail screen (All items / Categories / Add-ons).
 *
 * @figma-screen Owner · Menu group (detail: items / categories / add-ons)
 * @figma-node   2197:14589
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2197-14589
 * @figma-verified 2026-12-18 (ported 2026-12-19)
 * @route /owner/menu/:groupId (+ /categories, /add-ons — same component, tab in URL)
 *
 * Composition root: data via TanStack Query (`./api`), tabs + tools + the three table parts. Keeps
 * no presentational Tailwind — every block is a `@servd/ui` component or layout primitive.
 */
export function MenuGroupScreen() {
  const { groupId = '' } = useParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { toast } = useToast()
  const preview = useOpenMenuPreview()

  // Tab follows the URL segment so /categories and /add-ons deep-link straight to that tab.
  const tabFromPath: Tab = pathname.endsWith('/categories')
    ? 'categories'
    : pathname.endsWith('/add-ons')
      ? 'addons'
      : 'all'
  const [tab, setTab] = useState<Tab>(tabFromPath)
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
  const [needsAttention, setNeedsAttention] = useState(false)
  const [editing, setEditing] = useState<MenuItemView | null>(null)

  const groupsQ = useMenuGroups()
  const itemsQ = useMenuItems(groupId)
  const categoriesQ = useMenuCategories(groupId)

  const update = useUpdateItem(groupId)
  const duplicate = useDuplicateItem(groupId)
  const remove = useDeleteItem(groupId)

  const group = useMemo(() => groupsQ.data?.find((g) => g.id === groupId) ?? null, [groupsQ.data, groupId])
  const items = itemsQ.data ?? []
  const categories = categoriesQ.data ?? []

  const categoryRows = useMemo(() => deriveCategoryRows(categories, items), [categories, items])
  const categoryNames = useMemo(
    () => Array.from(new Set(categoryRows.map((c) => c.name))),
    [categoryRows],
  )

  const visibleItems = useMemo(() => {
    let list = categoryFilter
      ? items.filter((i) => (categories.find((c) => c.id === i.categoryId)?.name ?? '') === categoryFilter)
      : items
    if (needsAttention) list = list.filter((i) => i.status !== 'available')
    return list
  }, [items, categories, categoryFilter, needsAttention])

  const visibleCategoryRows = needsAttention
    ? categoryRows.filter((c) => !c.visible || c.available < c.dishes)
    : categoryRows

  function errToast(err: unknown, fallback: string) {
    toast(err instanceof ApiError ? resolveError(err).message : fallback, 'error')
  }

  const addManual = (category?: string) =>
    navigate(ROUTES.OWNER.MENU_ADD_MANUAL.absPath, { state: { groupId, menuName: group?.name, category } })

  // A failed read of the group list or its items: show an honest error (with retry) instead of
  // sitting on the loading spinner forever (the `!group` fall-through used to spin on error).
  if (groupsQ.isError || itemsQ.isError) {
    return (
      <ErrorState
        error={groupsQ.error ?? itemsQ.error}
        onRetry={() => {
          if (groupsQ.isError) groupsQ.refetch()
          if (itemsQ.isError) itemsQ.refetch()
        }}
      />
    )
  }

  // Not-found is decided by the groups list alone: once it has loaded and holds no matching id, the
  // group is gone — don't block on the items query (which 404s + retries for an unknown group).
  if (!group && groupsQ.isSuccess) {
    return (
      <Center as="section" style={{ minHeight: 320 }}>
        <Text tone="text-muted">This menu couldn&rsquo;t be found.</Text>
      </Center>
    )
  }

  if (!group || itemsQ.isLoading) {
    return (
      <Center as="section" style={{ minHeight: 320 }}>
        <Spinner size="lg" />
      </Center>
    )
  }

  return (
    <Box
      style={{
        width: '100%',
        paddingInline: 'clamp(24px, 6vw, 96px)',
        paddingTop: 48,
        paddingBottom: 24,
      }}
    >
      <Stack gap={6}>
      <GroupHeader
        group={group}
        onBreadcrumb={() => navigate(ROUTES.OWNER.MENU.absPath)}
        onPreview={() => preview.open(groupId, { onError: (e) => errToast(e, 'Could not open the guest preview.') })}
        onSettings={() => toast('Menu settings are coming soon', 'info')}
        onTypeIn={() => addManual()}
        onSnap={() => navigate(ROUTES.OWNER.MENU_AI_SNAP_PHOTOS.absPath, { state: { groupId } })}
      />

      <MenuGroupTools
        tab={tab}
        counts={{ all: items.length, categories: categoryRows.length, addons: 0 }}
        onTab={(t) => {
          setTab(t)
          setNeedsAttention(false)
        }}
        categoryFilter={categoryFilter}
        categoryOptions={categoryNames}
        onCategoryFilter={setCategoryFilter}
        needsAttention={needsAttention}
        onToggleNeedsAttention={() => setNeedsAttention((v) => !v)}
      />

      {tab === 'all' && (
        <AllItemsTable
          items={visibleItems}
          categories={categories}
          onEdit={(i) => setEditing(i)}
          onToggleStatus={(i, status) => update.mutate({ item: i, patch: { status } })}
          onDuplicate={(i: MenuItemView) =>
            duplicate.mutate(i, {
              onSuccess: () => toast(`${i.name} duplicated`, 'success'),
              onError: (e) => errToast(e, 'Could not duplicate the dish.'),
            })
          }
          onDelete={(i) => {
            if (!window.confirm(`Delete “${i.name}”? This can’t be undone.`)) return
            remove.mutate(i, {
              onSuccess: () => toast(`${i.name} deleted`, 'info'),
              onError: (e) => errToast(e, 'Could not delete the dish.'),
            })
          }}
          onMoveCategory={(i, categoryId) => update.mutate({ item: i, patch: { categoryId } })}
        />
      )}

      {tab === 'categories' && (
        <CategoriesTable rows={visibleCategoryRows} onAddDish={(c) => addManual(c.name)} />
      )}

      {tab === 'addons' && <AddOnsEmpty onCreate={() => addManual()} />}

      {editing ? (
        <ItemEditDrawer
          // Remount per dish so the form always starts from that dish's current values.
          key={editing.id}
          item={editing}
          categories={categories}
          saving={update.isPending}
          onClose={() => setEditing(null)}
          onSave={(patch) =>
            update.mutate(
              { item: editing, patch },
              {
                onSuccess: () => {
                  toast(`${patch.name ?? editing.name} saved`, 'success')
                  setEditing(null)
                },
                onError: (e) => errToast(e, 'Could not save the dish.'),
              },
            )
          }
        />
      ) : null}
      </Stack>
    </Box>
  )
}
