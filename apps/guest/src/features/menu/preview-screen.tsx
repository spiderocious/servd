import { useCallback, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Avatar, Badge, Box, Button, CategoryPill, Center, Row, Stack, Text, useIsMobile } from '@servd/ui'
import { AlertCircle, RefreshCw } from '@icons'
import type { GuestItem } from '../../data/types'
import { useMenuPreview } from '../../data/use-menu-preview'
import { MealView } from './widgets/meal-view'
import { MenuSections } from './widgets/menu-sections'
import { MenuSkeleton } from './widgets/menu-skeleton'
import { PreviewStatus } from './widgets/preview-status'

/**
 * @route /preview/:token
 *
 * The owner's read-only look at the guest storefront. Same header, category pills, sections and item
 * sheet as the real storefront (shared `MenuSections` / `MealView`), minus everything that would let you
 * order: no cart, no call-waiter, no add-to-basket. A link can cover one menu or all of a business's
 * menus (then a menu switcher appears); each menu shows its schedule-aware state — live now, outside
 * its schedule, or still a draft — so the owner sees what guests see, and when.
 */
export function PreviewScreen() {
  const { token } = useParams<{ token: string }>()
  const isMobile = useIsMobile()
  const preview = useMenuPreview(token)

  const [menuId, setMenuId] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState('popular')
  const [mealId, setMealId] = useState<string | null>(null)

  const data = preview.data
  const menu = useMemo(() => data?.menus.find((m) => m.menuGroup.id === menuId) ?? data?.menus[0], [data, menuId])

  const items = useMemo(() => {
    const map = new Map<string, GuestItem>()
    for (const c of menu?.categories ?? []) for (const it of c.items) map.set(it.id, it)
    return map
  }, [menu])
  const popular = useMemo(() => [...items.values()].filter((i) => i.popular), [items])

  const pills = useMemo(
    () => [
      ...(popular.length > 0 ? [{ id: 'popular', label: 'Popular' }] : []),
      ...(menu?.categories ?? []).map((c) => ({ id: c.id, label: c.name })),
    ],
    [menu, popular.length],
  )

  const selectCategory = useCallback((id: string) => {
    setActiveCategory(id)
    document.getElementById(`menu-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  if (preview.isLoading) return <MenuSkeleton />

  if (preview.isError || !data || !menu) {
    return (
      <Box bg="page" style={{ minHeight: '100dvh' }}>
        <Center style={{ minHeight: '100dvh', padding: 24 }}>
          <Stack gap={5} align="center" style={{ width: '100%', maxWidth: 360 }}>
            <Box bg="panel" color="text-muted" style={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 14 }}>
              <AlertCircle size={24} aria-hidden="true" />
            </Box>
            <Stack gap={1} align="center">
              <Text as="h2" size="lg" weight="semibold" align="center">
                {preview.invalid ? 'This preview link isn’t valid' : 'Couldn’t load the preview'}
              </Text>
              <Text tone="text-muted" align="center">
                {preview.invalid
                  ? 'It may have expired, or the menu was removed. Open “Preview as guest” again from your Servd dashboard.'
                  : 'Check your connection and try again.'}
              </Text>
            </Stack>
            {!preview.invalid && (
              <Button variant="primary" leftIcon={<RefreshCw size={16} />} onClick={() => void preview.refetch()} fullWidth>
                Try again
              </Button>
            )}
          </Stack>
        </Center>
      </Box>
    )
  }

  const restaurantName = data.business.name || 'Menu'
  const hasDishes = menu.categories.length > 0

  return (
    <Box bg="panel" style={{ minHeight: '100dvh' }}>
      <Box bg="panel" px={4} py={3} border="border" style={{ position: 'sticky', top: 0, zIndex: 30, borderWidth: 0, borderBottomWidth: 1 }}>
        <Row gap={3} align="center" justify="between">
          <Row gap={2} align="center" style={{ minWidth: 0 }}>
            <Avatar name={restaurantName} src={data.business.logoUrl ?? undefined} size="sm" tone="brand" />
            <Text size="xl" weight="semibold" truncate>
              {restaurantName}
            </Text>
          </Row>
          <Badge variant="info">Preview</Badge>
        </Row>

        {!data.single && data.menus.length > 1 && (
          <Box style={{ overflowX: 'auto', marginTop: 12 }}>
            <Row gap={2} aria-label="Menus">
              {data.menus.map((m) => (
                <CategoryPill
                  key={m.menuGroup.id}
                  label={m.menuGroup.name}
                  active={m.menuGroup.id === menu.menuGroup.id}
                  onClick={() => {
                    setMenuId(m.menuGroup.id)
                    setActiveCategory('popular')
                  }}
                />
              ))}
            </Row>
          </Box>
        )}

        {hasDishes && (
          <Box style={{ overflowX: 'auto', marginTop: 12 }}>
            <Row gap={2}>
              {pills.map((c) => (
                <CategoryPill key={c.id} label={c.label} active={c.id === activeCategory} onClick={() => selectCategory(c.id)} />
              ))}
            </Row>
          </Box>
        )}
      </Box>

      <PreviewStatus menu={menu} />

      <Box px={4} py={4} style={{ maxWidth: 1200, marginInline: 'auto', paddingBottom: 48 }}>
        {hasDishes ? (
          <MenuSections popular={popular} categories={menu.categories} isPhone={isMobile} onOpen={setMealId} />
        ) : (
          <Center style={{ minHeight: 240 }}>
            <Text tone="text-muted" align="center">
              This menu has no visible dishes yet.
            </Text>
          </Center>
        )}
      </Box>

      {mealId && items.has(mealId) && (
        <MealView
          key={mealId}
          readOnly
          item={items.get(mealId)!}
          categoryName={menu.categories.find((c) => c.items.some((i) => i.id === mealId))?.name}
          onClose={() => setMealId(null)}
        />
      )}
    </Box>
  )
}
