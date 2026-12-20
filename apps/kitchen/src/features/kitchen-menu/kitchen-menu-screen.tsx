import { useMemo, useState } from 'react'
import {
  Badge,
  Box,
  Button,
  CategoryPill,
  Center,
  Divider,
  Flex,
  Input,
  ListRow,
  QueryState,
  Row,
  Skeleton,
  Stack,
  Switch,
  Text,
  useBreakpoint,
  useToast,
} from '@servd/ui'
import { AlertTriangle, Search } from '@icons'
import { ApiError, resolveError } from '@servd/core'
import { KitchenShell } from '../../app/shell/kitchen-shell'
import {
  useAvailabilityAction,
  useBranchId,
  useKitchenHeader,
  useKitchenItems,
} from '../../data/use-kitchen'
import type { DishStatus, KitchenItemView } from '../../data/types'
import { TakeoffModal } from './widgets/takeoff-modal'
import { SizeToggleDrawer } from './widgets/size-toggle-drawer'
import type { SizeToggleDish } from './widgets/size-toggle-drawer'

interface Dish {
  id: string
  name: string
  groupId: string
  groupName: string
  status: DishStatus
  available: boolean
  untilNote?: string
  sizes: { id: string; label: string; available: boolean }[]
  addOns: { id: string; label: string; available: boolean }[]
}

type FilterChip = 'all' | 'available' | 'off'

function untilNoteFor(state: DishStatus, until: string | null): string | undefined {
  if (state === 'available' || !until) return undefined
  const label = state === 'sold_out' ? 'Sold out' : 'Unavailable'
  const d = new Date(until)
  return `${label} until ${d.toLocaleString(undefined, { hour: 'numeric', minute: '2-digit', hour12: true })}`
}

function toDish(item: KitchenItemView): Dish {
  return {
    id: item.itemId,
    name: item.name,
    groupId: item.groupId,
    groupName: item.groupName,
    status: item.state,
    available: item.state === 'available',
    untilNote: untilNoteFor(item.state, item.until),
    sizes: item.variations.map((v) => ({ id: v.id, label: v.label, available: v.state === 'available' })),
    addOns: item.sides.map((s) => ({ id: s.id, label: s.label, available: s.state === 'available' })),
  }
}

function DishRow({
  dish,
  onToggle,
  onOpenOptions,
}: {
  dish: Dish
  onToggle: (next: boolean) => void
  onOpenOptions: () => void
}) {
  const hasOptions = dish.sizes.length > 0 || dish.addOns.length > 0
  return (
    <Box px={4} py={3}>
      <Row gap={4} align="start" justify="between">
        <Stack gap={1}>
          <Row gap={2} align="center">
            <Text size="sm" weight="medium">
              {dish.name}
            </Text>
            {dish.status === 'sold_out' && <Badge variant="negative" size="sm">Sold out</Badge>}
            {dish.status === 'unavailable' && <Badge size="sm">Unavailable</Badge>}
          </Row>
          <Text size="body-sm" tone="text-muted">
            {[
              dish.groupName,
              dish.sizes.length > 0 ? `${dish.sizes.length} sizes` : null,
              dish.addOns.length > 0 ? `${dish.addOns.length} add-ons` : null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </Text>
          {dish.untilNote && (
            <Row gap={1} align="center">
              <AlertTriangle size={14} aria-hidden="true" />
              <Text size="body-sm" tone="text-muted">
                {dish.untilNote}
              </Text>
            </Row>
          )}
        </Stack>
        <Row gap={3} align="center">
          <Button variant="secondary" size="sm" onClick={onOpenOptions}>
            {hasOptions ? 'Sizes & options' : 'Details'}
          </Button>
          <Switch checked={dish.available} onCheckedChange={onToggle} aria-label={`Toggle ${dish.name} availability`} />
        </Row>
      </Row>
    </Box>
  )
}

/**
 * @figma-screen Kitchen · Menu (availability)
 * @figma-node   2231:1043
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2231-1043
 * @figma-mobile 2233:1726
 * @route /kitchen/menu
 * @figma-note Dish availability list with a category rail, search + sold-out/off-menu filters, and the
 *   take-off-menu sheet (2233:1047) + sizes & options drawer (2233:1273).
 */
export function KitchenMenuScreen() {
  const { toast } = useToast()
  const branchId = useBranchId()
  const { restaurantName, branchName } = useKitchenHeader(branchId)
  const itemsQ = useKitchenItems()
  const availability = useAvailabilityAction()
  const isPhone = useBreakpoint() === 'base'

  const [activeCategory, setActiveCategory] = useState('all')
  const [filter, setFilter] = useState<FilterChip>('all')
  const [query, setQuery] = useState('')
  const [takeoffDish, setTakeoffDish] = useState<Dish | null>(null)
  const [optionsDish, setOptionsDish] = useState<Dish | null>(null)

  const items = itemsQ.data ?? []
  const dishes = useMemo(() => items.map(toDish), [items])
  const offCount = useMemo(() => dishes.filter((d) => !d.available).length, [dishes])

  const categories = useMemo(() => {
    const byGroup = new Map<string, { id: string; label: string; count: number }>()
    for (const it of items) {
      const g = byGroup.get(it.groupId) ?? { id: it.groupId, label: it.groupName, count: 0 }
      g.count += 1
      byGroup.set(it.groupId, g)
    }
    return [{ id: 'all', label: 'All dishes', count: items.length }, ...byGroup.values()]
  }, [items])

  async function setAvailability(
    targetKind: 'item' | 'variation' | 'side',
    targetId: string,
    state: DishStatus,
    until: string | null,
  ) {
    try {
      await availability.mutateAsync({ targetKind, targetId, state, until, branchId })
    } catch (err) {
      toast(err instanceof ApiError ? resolveError(err).message : 'Could not update availability.', 'error')
    }
  }

  function handleToggle(dish: Dish, next: boolean) {
    if (!next) {
      setTakeoffDish(dish)
      return
    }
    setAvailability('item', dish.id, 'available', null)
  }

  function confirmTakeoff(status: Exclude<DishStatus, 'available'>, until: string | null) {
    if (!takeoffDish) return
    setAvailability('item', takeoffDish.id, status, until)
    setTakeoffDish(null)
  }

  const visibleGroups = categories
    .filter((c) => c.id !== 'all')
    .filter((g) => activeCategory === 'all' || g.id === activeCategory)
    .map((g) => ({
      ...g,
      dishes: dishes
        .filter((d) => d.groupId === g.id)
        .filter((d) => {
          if (filter === 'available' && !d.available) return false
          if (filter === 'off' && d.available) return false
          if (query && !d.name.toLowerCase().includes(query.toLowerCase())) return false
          return true
        }),
    }))
    .filter((g) => g.dishes.length > 0)

  const sizeToggleDish: SizeToggleDish | null = optionsDish
    ? {
        id: optionsDish.id,
        name: optionsDish.name,
        meta: optionsDish.groupName,
        available: optionsDish.available,
        sizes: optionsDish.sizes,
        addOns: optionsDish.addOns,
      }
    : null

  return (
    <KitchenShell active="menu" restaurantName={restaurantName} branchName={branchName}>
      <Flex direction={isPhone ? 'col' : 'row'} style={{ height: '100%' }}>
        {/* Category rail — a vertical list on tablet/desktop; on phone a horizontal scrolling strip of
           chips above the dishes (Figma mobile 2233:1726 drops the rail for a category tab row). The
           "off the menu" count is already surfaced by the "Off the menu · N" filter pill on phone. */}
        {isPhone ? (
          <Box
            px={4}
            py={3}
            border="border"
            style={{ overflowX: 'auto', flexShrink: 0 }}
          >
            <Flex direction="row" gap={2} align="center" style={{ width: 'max-content' }}>
              {categories.map((cat) => (
                <CategoryPill
                  key={cat.id}
                  label={`${cat.label} · ${cat.count}`}
                  active={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                />
              ))}
            </Flex>
          </Box>
        ) : (
          <Box style={{ width: 240, flexShrink: 0 }} border="border">
            <Box p={5}>
              <Stack gap={1}>
                <Text size="xs" weight="medium" tone="text-muted">
                  Categories
                </Text>
                {categories.map((cat) => (
                  <ListRow
                    key={cat.id}
                    title={cat.label}
                    value={
                      <Text size="body-sm" tone="text-muted">
                        {cat.count}
                      </Text>
                    }
                    onClick={() => setActiveCategory(cat.id)}
                  />
                ))}
                {offCount > 0 && (
                  <Box bg="warning-bg" radius="card" p={3} mt={4}>
                    <Stack gap={1}>
                      <Text size="sm" weight="medium">
                        {offCount} off the menu now
                      </Text>
                      <Text size="xs" tone="text-muted">
                        Guests and waiters stop seeing these until they&rsquo;re turned back on.
                      </Text>
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Box>
          </Box>
        )}

        {/* Dishes */}
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Stack>
            <Box px={4} py={4}>
              <Flex direction="row" gap={2} align="center" wrap>
                <Box style={{ flex: 1, minWidth: 200 }}>
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search dishes and add-ons"
                    leftElement={<Search size={16} />}
                  />
                </Box>
                <Row gap={2} align="center">
                  <CategoryPill label="All" active={filter === 'all'} onClick={() => setFilter('all')} />
                  <CategoryPill
                    label="Available"
                    active={filter === 'available'}
                    onClick={() => setFilter('available')}
                  />
                  <CategoryPill
                    label={`Off the menu · ${offCount}`}
                    active={filter === 'off'}
                    onClick={() => setFilter('off')}
                  />
                </Row>
              </Flex>
            </Box>
            <Divider />

            <QueryState
              query={itemsQ}
              skeleton={
                <Stack gap={2}>
                  <Skeleton height={56} width="100%" />
                  <Skeleton height={56} width="100%" />
                  <Skeleton height={56} width="100%" />
                  <Skeleton height={56} width="100%" />
                </Stack>
              }
            >
              {() =>
                visibleGroups.length === 0 ? (
                  <Center style={{ minHeight: 280 }}>
                    <Stack gap={1} align="center">
                      <Text size="sm" weight="medium">
                        No dishes found
                      </Text>
                      <Text size="body-sm" tone="text-muted">
                        Try a different search or filter.
                      </Text>
                    </Stack>
                  </Center>
                ) : (
                  <Stack>
                    {visibleGroups.map((group) => (
                  <Box key={group.id}>
                    <Box px={4} py={2} bg="page">
                      <Row justify="between" align="center">
                        <Text size="body-sm" weight="semibold">
                          {group.label}
                        </Text>
                        <Text size="xs" tone="text-muted">
                          {group.dishes.filter((d) => d.available).length}/{group.dishes.length} available
                        </Text>
                      </Row>
                    </Box>
                    {group.dishes.map((dish, i) => (
                      <Box key={dish.id}>
                        {i > 0 && <Divider />}
                        <DishRow
                          dish={dish}
                          onToggle={(next) => handleToggle(dish, next)}
                          onOpenOptions={() => setOptionsDish(dish)}
                        />
                      </Box>
                    ))}
                    <Divider />
                  </Box>
                ))}
                  </Stack>
                )
              }
            </QueryState>
          </Stack>
        </Box>
      </Flex>

      <TakeoffModal dish={takeoffDish} onClose={() => setTakeoffDish(null)} onConfirm={confirmTakeoff} />

      <SizeToggleDrawer
        dish={sizeToggleDish}
        onClose={() => setOptionsDish(null)}
        onToggleWhole={(next) => {
          if (optionsDish) setAvailability('item', optionsDish.id, next ? 'available' : 'sold_out', null)
        }}
        onToggleSize={(sizeId, next) => setAvailability('variation', sizeId, next ? 'available' : 'sold_out', null)}
        onToggleAddOn={(addOnId, next) => setAvailability('side', addOnId, next ? 'available' : 'sold_out', null)}
      />
    </KitchenShell>
  )
}
