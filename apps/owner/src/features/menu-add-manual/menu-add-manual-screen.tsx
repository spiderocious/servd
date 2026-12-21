import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Box,
  Button,
  FormField,
  Input,
  Row,
  Select,
  ServdMark,
  Spacer,
  Spinner,
  Stack,
  Text,
  useToast,
} from '@servd/ui'
import { Plus, X } from '@icons'
import { useBranches } from '../settings/api/use-business'
import { usePublishDishes, publishErrorMessage } from './api/use-publish-dishes'
import { emptyDish, priceToMinor } from './types/draft'
import type { DishDraft } from './types/draft'
import { DishCard } from './widgets/dish-card'
import { CollapsedDishRow } from './widgets/collapsed-dish-row'

/**
 * Owner · Menus · Create a menu · Add dishes manually.
 *
 * @figma-screen Owner · Menu · Add dishes manually
 * @figma-node   2216:18628
 * @figma-url    https://www.figma.com/design/dsroCp3uKgv0ksHAbiB2en/Servd?node-id=2216-18628
 * @figma-verified 2026-12-19
 * @route /owner/menu/add/manual
 *
 * A full-bleed wizard step (rendered OUTSIDE the owner shell): breadcrumb + save/publish chrome, a
 * menu-name field, a branch selector, and a list of dish cards (one expanded at a time). Publishing
 * creates the group, its categories and its items in order (see {@link usePublishDishes}).
 *
 * Data gap (FLAG-15): the backend has no create route for variation sets or side sets, so each dish
 * carries a single flat price and the card shows a note where the Figma's Variations / Add-ons tables
 * would go. Building editable tables that silently dropped on publish would be dishonest.
 */
export function MenuAddManualScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const branchesQ = useBranches()
  const { publish, saving } = usePublishDishes()

  const incomingName = (location.state as { menuName?: string } | null)?.menuName ?? 'Lunch menu'
  const [menuName, setMenuName] = useState(incomingName)
  const [branchId, setBranchId] = useState('all')
  const [dishes, setDishes] = useState<DishDraft[]>(() => [emptyDish()])
  const [expandedId, setExpandedId] = useState<string | null>(() => dishes[0]?.id ?? null)

  const displayName = menuName.trim() || 'this menu'

  // Category suggestions: every distinct category the draft dishes already use.
  const knownCategories = useMemo(() => {
    const seen = new Set<string>()
    const out: string[] = []
    for (const d of dishes) {
      const c = d.category.trim()
      if (c && !seen.has(c.toLowerCase())) {
        seen.add(c.toLowerCase())
        out.push(c)
      }
    }
    return out
  }, [dishes])

  function patchDish(id: string, patch: Partial<DishDraft>) {
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)))
  }

  function removeDish(id: string) {
    setDishes((prev) => {
      const next = prev.filter((d) => d.id !== id)
      if (expandedId === id) setExpandedId(next[0]?.id ?? null)
      return next.length ? next : [emptyDish()]
    })
  }

  function addDish() {
    const dish = emptyDish()
    setDishes((prev) => [...prev, dish])
    setExpandedId(dish.id)
  }

  async function onPublish() {
    if (!menuName.trim()) {
      toast('Give the menu a name first.', 'error')
      return
    }
    if (dishes.some((d) => d.photoUploading)) {
      toast('A photo is still uploading — one moment.', 'info')
      return
    }
    const incomplete = dishes.filter((d) => !d.name.trim() || !d.category.trim() || !priceToMinor(d.price))
    if (incomplete.length > 0) {
      toast('Every dish needs a name, category and price.', 'error')
      if (incomplete[0]) setExpandedId(incomplete[0].id)
      return
    }
    try {
      const { groupId } = await publish(menuName.trim(), dishes)
      toast(`${dishes.length === 1 ? 'Dish' : 'Dishes'} added to ${menuName.trim()}`, 'success')
      navigate(ROUTES.OWNER.MENU_GROUP.absPath.replace(':groupId', groupId))
    } catch (err) {
      toast(publishErrorMessage(err, 'Could not save these dishes.'), 'error')
    }
  }

  const branches = branchesQ.data ?? []

  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        background: 'var(--color-panel-bg)',
      }}
    >
      {/* Top bar */}
      <Box
        as="header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          paddingInline: 24,
          paddingBlock: 12,
          background: 'var(--color-panel-bg)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <Box
          as="button"
          onClick={() => navigate(ROUTES.OWNER.MENU_ADD.absPath)}
          aria-label="Close"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 32,
            height: 32,
            flexShrink: 0,
            borderRadius: 8,
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </Box>
        <Row gap={2} align="center" style={{ minWidth: 0, flex: 1 }}>
          <ServdMark size={18} />
          <Text size="sm" tone="text-muted" truncate>
            {displayName} · Add dishes manually
          </Text>
        </Row>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate(ROUTES.OWNER.MENU.absPath)}
        >
          Save as draft
        </Button>
        <Button size="sm" loading={saving} onClick={() => void onPublish()}>
          Publish to {menuName.trim() || 'menu'}
        </Button>
      </Box>

      {/* Body */}
      <Box
        style={{
          width: '100%',
          flex: 1,
          paddingInline: 'clamp(24px, 6vw, 96px)',
          paddingTop: 48,
          paddingBottom: 96,
        }}
      >
        <Box style={{ marginInline: 'auto', width: '100%', maxWidth: 720 }}>
          <Stack gap={2}>
            <Text as="h1" size="heading" weight="medium">
              Add menu items
            </Text>
            <Text size="body-lg" tone="text-muted">
              Add each dish your guests can order, with photos and prices.
            </Text>
          </Stack>

          <Box style={{ height: 32 }} />

          <Stack gap={5}>
            <FormField label="Menu name" htmlFor="manual-menu-name">
              <Input
                id="manual-menu-name"
                value={menuName}
                onChange={(e) => setMenuName(e.target.value)}
                placeholder="Lunch menu"
                aria-label="Menu name"
              />
            </FormField>

            <FormField label="Available at" htmlFor="manual-branch">
              <Select
                id="manual-branch"
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
                aria-label="Available at"
              >
                <option value="all">All branches{branches.length ? ` (${branches.length})` : ''}</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </Select>
            </FormField>
          </Stack>

          <Box style={{ height: 32 }} />

          <Row align="baseline">
            <Text as="h2" size="lg" weight="semibold">
              Items ({dishes.length})
            </Text>
            <Spacer grow />
            <Text size="body-sm" tone="text-muted">
              Drag to reorder
            </Text>
          </Row>

          <Box style={{ height: 16 }} />

          <Stack gap={4}>
            {dishes.map((dish, i) =>
              dish.id === expandedId ? (
                <DishCard
                  key={dish.id}
                  index={i}
                  dish={dish}
                  categories={knownCategories}
                  onChange={(patch) => patchDish(dish.id, patch)}
                  onRemove={() => removeDish(dish.id)}
                  removable={dishes.length > 1}
                />
              ) : (
                <CollapsedDishRow key={dish.id} dish={dish} onEdit={() => setExpandedId(dish.id)} />
              ),
            )}

            {/* + Add another item (dashed) */}
            <Box
              as="button"
              onClick={addDish}
              radius="card"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                width: '100%',
                paddingBlock: 18,
                border: '1px dashed var(--color-border-strong)',
                background: 'transparent',
                color: 'var(--color-text-link)',
                cursor: 'pointer',
              }}
            >
              <Plus size={18} />
              <Text size="sm" weight="medium" tone="text-link">
                Add another item
              </Text>
            </Box>
          </Stack>

          {branchesQ.isLoading ? (
            <Box style={{ paddingTop: 24, display: 'flex', justifyContent: 'center' }}>
              <Spinner />
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  )
}
