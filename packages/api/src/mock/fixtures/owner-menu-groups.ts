/**
 * Mock fixtures for the owner **menu-group** screen (the first screen ported, Figma node
 * 2197:14589 — "Owner · Menu group (items/categories/add-ons)").
 *
 * Endpoints (relative to `/api/v1`, see `EP.*`):
 *   GET   /owner/menu-groups                   → MenuGroup[]        (SV-MENU-OK-0002)
 *   GET   /owner/menu-groups/:id               → MenuGroup          (SV-MENU-OK-0014 group detail)
 *   GET   /owner/menu-groups/:id/categories    → MenuCategory[]     (SV-MENU-OK-0015)
 *   GET   /owner/menu-groups/:id/items          → MenuItemView[]     (SV-MENU-OK-0007)
 *   POST  /owner/menu-groups/:id/items          → MenuItemView       (SV-MENU-OK-0008, echoes created)
 *   PATCH /owner/items/:itemId                  → MenuItemView       (SV-MENU-OK-0009, echoes updated)
 *
 * Shape sources mirrored exactly:
 *   - Backend response contract: API.md §menu (SV-MENU-*). The frontend calls `apiClient.get<...>`
 *     with the view types directly (no transform layer — confirmed in
 *     frontend/src/features/owner/screen/owner-menu-group-screen.tsx), so the backend JSON and the
 *     view types are 1:1 here. The handlers therefore return the view-type shapes below.
 *   - View types: frontend/src/features/owner/types/menu.ts (MenuGroup, MenuCategory, MenuItemView,
 *     MenuItemStatus, MenuItemInput). Re-declared locally because the screen port (RFC #3) will own
 *     them — they are NOT in `@servd/core` yet. `Money` IS in `@servd/core`, so it's imported.
 *
 * Data: one live "Lunch menu" group (the detail under test) with 4 categories (Peppersoups, Rice &
 * Swallow, Grills, Drinks) and 16 dishes across mixed statuses (available / sold_out / hidden),
 * prep times, popular flags and one variation-backed dish; plus a scheduled "Dinner menu" and a
 * draft "Weekend specials" group so the list screen has more than one row.
 */

import type { Money } from '@servd/core'

import { mockError, registerMocks } from '../mock-registry'
import type { MockContext } from '../mock-registry'

// ── View types (mirror frontend/src/features/owner/types/menu.ts verbatim) ──────────────────────

interface MenuGroup {
  id: string
  branchId: string | null
  name: string
  color: string | null
  zOrder: number
  live: boolean
  /** JSON-encoded schedule array; `"[]"` / `""` means "always shown". */
  schedule: string
  createdAt: string
}

interface MenuCategory {
  id: string
  name: string
  visible: boolean
  sortOrder: number
}

type MenuItemStatus = 'available' | 'sold_out' | 'hidden'

interface MenuItemView {
  id: string
  categoryId: string
  name: string
  tag: string | null
  description: string | null
  photoUrl: string | null
  prepMinutes: number | null
  popular: boolean
  status: MenuItemStatus
  basePrice: Money | null
  variationSetId: string | null
  sideSetId: string | null
  sortOrder: number
}

/** The full group PATCH body the screen sends (frontend `MenuGroupInput`). */
interface MenuGroupInput {
  branchId: string | null
  name: string
  color: string | null
  zOrder: number
  live: boolean | null
  schedule: string
}

/** The POST/PATCH body the screen sends (frontend `MenuItemInput`) — `basePriceMinor`, not Money. */
interface MenuItemInput {
  categoryId: string
  name: string
  tag: string | null
  description: string | null
  photoUrl: string | null
  prepMinutes: number | null
  popular: boolean
  status: MenuItemStatus
  basePriceMinor: number | null
  variationSetId: string | null
  sideSetId: string | null
  sortOrder: number
}

interface VariationSetInput {
  name: string
  variations: Array<{ label: string; priceMinor: number | null; sortOrder?: number }>
}

interface SideSetInput {
  name: string
  sides: Array<{ label: string; priceMinor: number; sortOrder?: number }>
}

interface VariationSetView {
  id: string
  groupId: string
  name: string
  variations: Array<{ id: string; label: string; price: Money | null }>
  createdAt: string
}

interface SideSetView {
  id: string
  groupId: string
  name: string
  sides: Array<{ id: string; label: string; price: Money | null }>
  createdAt: string
}

// ── Helpers ─────────────────────────────────────────────────────────────────────────────────────

/** NGN minor units (kobo) → the standard backend Money shape. */
function ngn(minor: number): Money {
  return { amount: minor, currency: 'Naira', currencyCode: 'NGN' }
}

// ── Seed data ──────────────────────────────────────────────────────────────────────────────────

const LUNCH_GROUP_ID = 'mg_lunch_0001'
const DINNER_GROUP_ID = 'mg_dinner_0002'
const WEEKEND_GROUP_ID = 'mg_weekend_0003'
const BRANCH_ID = 'br_victoria_island_01'
const VARIATION_SET_SUYA = 'vs_suya_portions_01'

const GROUPS: MenuGroup[] = [
  {
    id: LUNCH_GROUP_ID,
    branchId: BRANCH_ID,
    name: 'Lunch menu',
    color: '#E8A13A',
    zOrder: 0,
    live: true,
    schedule: '[]', // always shown
    createdAt: '2026-11-02T09:15:00.000Z',
  },
  {
    id: DINNER_GROUP_ID,
    branchId: BRANCH_ID,
    name: 'Dinner menu',
    color: '#3A6EA5',
    zOrder: 1,
    live: true,
    // Scheduled: shown Mon–Sun 17:00–23:00 (the screen only checks the array is non-empty).
    schedule: JSON.stringify([{ days: [1, 2, 3, 4, 5, 6, 0], start: '17:00', end: '23:00' }]),
    createdAt: '2026-11-02T09:20:00.000Z',
  },
  {
    id: WEEKEND_GROUP_ID,
    branchId: null, // business-wide draft, not pinned to a branch yet
    name: 'Weekend specials',
    color: null,
    zOrder: 2,
    live: false, // draft / not live
    schedule: '[]',
    createdAt: '2026-12-10T14:05:00.000Z',
  },
]

const CAT_PEPPERSOUP = 'cat_peppersoup_01'
const CAT_RICE_SWALLOW = 'cat_rice_swallow_02'
const CAT_GRILLS = 'cat_grills_03'
const CAT_DRINKS = 'cat_drinks_04'

const LUNCH_CATEGORIES: MenuCategory[] = [
  { id: CAT_PEPPERSOUP, name: 'Peppersoups', visible: true, sortOrder: 0 },
  { id: CAT_RICE_SWALLOW, name: 'Rice & Swallow', visible: true, sortOrder: 1 },
  { id: CAT_GRILLS, name: 'Grills', visible: true, sortOrder: 2 },
  { id: CAT_DRINKS, name: 'Drinks', visible: false, sortOrder: 3 }, // hidden category
]

const LUNCH_ITEMS: MenuItemView[] = [
  // Peppersoups
  {
    id: 'mi_catfish_pepsoup',
    categoryId: CAT_PEPPERSOUP,
    name: 'Catfish peppersoup',
    tag: 'Spicy',
    description: 'Fresh catfish simmered in a fiery scent-leaf and uziza broth.',
    photoUrl: 'https://cdn.servd.app/mock/menu/catfish-peppersoup.jpg',
    prepMinutes: 20,
    popular: true,
    status: 'available',
    basePrice: ngn(650000), // ₦6,500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 0,
  },
  {
    id: 'mi_goat_pepsoup',
    categoryId: CAT_PEPPERSOUP,
    name: 'Goat meat peppersoup',
    tag: 'Spicy',
    description: 'Tender goat meat in a rich, peppery scent-leaf broth.',
    photoUrl: null,
    prepMinutes: 25,
    popular: false,
    status: 'sold_out',
    basePrice: ngn(720000), // ₦7,200.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 1,
  },
  {
    id: 'mi_chicken_pepsoup',
    categoryId: CAT_PEPPERSOUP,
    name: 'Chicken peppersoup',
    tag: null,
    description: 'Light, warming chicken peppersoup with yam cubes.',
    photoUrl: null,
    prepMinutes: 18,
    popular: false,
    status: 'available',
    basePrice: ngn(550000), // ₦5,500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 2,
  },
  // Rice & Swallow
  {
    id: 'mi_jollof_chicken',
    categoryId: CAT_RICE_SWALLOW,
    name: 'Jollof rice & chicken',
    tag: 'Bestseller',
    description: 'Smoky party jollof with a grilled chicken lap and fried plantain.',
    photoUrl: 'https://cdn.servd.app/mock/menu/jollof-chicken.jpg',
    prepMinutes: 15,
    popular: true,
    status: 'available',
    basePrice: ngn(480000), // ₦4,800.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 3,
  },
  {
    id: 'mi_fried_rice',
    categoryId: CAT_RICE_SWALLOW,
    name: 'Fried rice & turkey',
    tag: null,
    description: 'Vegetable fried rice served with grilled turkey.',
    photoUrl: null,
    prepMinutes: 15,
    popular: false,
    status: 'available',
    basePrice: ngn(520000), // ₦5,200.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 4,
  },
  {
    id: 'mi_pounded_yam_egusi',
    categoryId: CAT_RICE_SWALLOW,
    name: 'Pounded yam & egusi',
    tag: null,
    description: 'Hand-pounded yam with melon-seed soup and assorted meat.',
    photoUrl: null,
    prepMinutes: 22,
    popular: true,
    status: 'available',
    basePrice: ngn(600000), // ₦6,000.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 5,
  },
  {
    id: 'mi_amala_ewedu',
    categoryId: CAT_RICE_SWALLOW,
    name: 'Amala & ewedu',
    tag: null,
    description: 'Yam-flour amala with ewedu and gbegiri, plus assorted meat.',
    photoUrl: null,
    prepMinutes: 20,
    popular: false,
    status: 'hidden', // temporarily off the guest menu
    basePrice: ngn(580000), // ₦5,800.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 6,
  },
  {
    id: 'mi_ofada_rice',
    categoryId: CAT_RICE_SWALLOW,
    name: 'Ofada rice & ayamase',
    tag: 'Spicy',
    description: 'Local ofada rice with the classic green-pepper ayamase sauce.',
    photoUrl: null,
    prepMinutes: 18,
    popular: false,
    status: 'available',
    basePrice: ngn(560000), // ₦5,600.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 7,
  },
  // Grills
  {
    id: 'mi_suya',
    categoryId: CAT_GRILLS,
    name: 'Beef suya',
    tag: 'Spicy',
    description: 'Char-grilled spiced beef skewers with yaji, onions and tomato.',
    photoUrl: 'https://cdn.servd.app/mock/menu/beef-suya.jpg',
    prepMinutes: 12,
    popular: true,
    status: 'available',
    // Priced by portion → no flat base price, a variation set drives the price.
    basePrice: null,
    variationSetId: VARIATION_SET_SUYA,
    sideSetId: null,
    sortOrder: 8,
  },
  {
    id: 'mi_grilled_tilapia',
    categoryId: CAT_GRILLS,
    name: 'Grilled tilapia',
    tag: null,
    description: 'Whole tilapia grilled with pepper sauce, served with fried plantain.',
    photoUrl: null,
    prepMinutes: 28,
    popular: false,
    status: 'available',
    basePrice: ngn(850000), // ₦8,500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 9,
  },
  {
    id: 'mi_asun',
    categoryId: CAT_GRILLS,
    name: 'Asun (peppered goat)',
    tag: 'Spicy',
    description: 'Smoky peppered goat meat tossed with onions and scotch bonnet.',
    photoUrl: null,
    prepMinutes: 16,
    popular: true,
    status: 'sold_out',
    basePrice: ngn(700000), // ₦7,000.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 10,
  },
  {
    id: 'mi_peppered_chicken',
    categoryId: CAT_GRILLS,
    name: 'Peppered chicken',
    tag: null,
    description: 'Grilled chicken quarters glazed in a sticky pepper sauce.',
    photoUrl: null,
    prepMinutes: 20,
    popular: false,
    status: 'available',
    basePrice: ngn(620000), // ₦6,200.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 11,
  },
  // Drinks
  {
    id: 'mi_chapman',
    categoryId: CAT_DRINKS,
    name: 'Chapman',
    tag: null,
    description: 'House chapman with a splash of bitters and a cucumber ribbon.',
    photoUrl: null,
    prepMinutes: 5,
    popular: true,
    status: 'available',
    basePrice: ngn(250000), // ₦2,500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 12,
  },
  {
    id: 'mi_zobo',
    categoryId: CAT_DRINKS,
    name: 'Zobo',
    tag: null,
    description: 'Chilled hibiscus drink infused with ginger and pineapple.',
    photoUrl: null,
    prepMinutes: 3,
    popular: false,
    status: 'available',
    basePrice: ngn(150000), // ₦1,500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 13,
  },
  {
    id: 'mi_palm_wine',
    categoryId: CAT_DRINKS,
    name: 'Fresh palm wine (jug)',
    tag: null,
    description: 'Tapped-today palm wine, served by the jug.',
    photoUrl: null,
    prepMinutes: null, // served as-is, no prep
    popular: false,
    status: 'hidden',
    basePrice: ngn(400000), // ₦4,000.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 14,
  },
  {
    id: 'mi_bottled_water',
    categoryId: CAT_DRINKS,
    name: 'Bottled water',
    tag: null,
    description: null,
    photoUrl: null,
    prepMinutes: null,
    popular: false,
    status: 'available',
    basePrice: ngn(50000), // ₦500.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 15,
  },
]

// The dinner group is live too but holds its own small set; the detail screen under test is Lunch.
const DINNER_CATEGORIES: MenuCategory[] = [
  { id: 'cat_dinner_mains_01', name: 'Mains', visible: true, sortOrder: 0 },
  { id: 'cat_dinner_sides_02', name: 'Sides', visible: true, sortOrder: 1 },
]

const DINNER_ITEMS: MenuItemView[] = [
  {
    id: 'mi_dinner_seafood_okra',
    categoryId: 'cat_dinner_mains_01',
    name: 'Seafood okra & eba',
    tag: null,
    description: 'Okra loaded with prawns, snail and fish, served with eba.',
    photoUrl: null,
    prepMinutes: 24,
    popular: true,
    status: 'available',
    basePrice: ngn(900000), // ₦9,000.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 0,
  },
  {
    id: 'mi_dinner_plantain',
    categoryId: 'cat_dinner_sides_02',
    name: 'Fried plantain (dodo)',
    tag: null,
    description: 'Ripe plantain fried golden.',
    photoUrl: null,
    prepMinutes: 8,
    popular: false,
    status: 'available',
    basePrice: ngn(120000), // ₦1,200.00
    variationSetId: null,
    sideSetId: null,
    sortOrder: 1,
  },
]

const CATEGORIES_BY_GROUP: Record<string, MenuCategory[]> = {
  [LUNCH_GROUP_ID]: LUNCH_CATEGORIES,
  [DINNER_GROUP_ID]: DINNER_CATEGORIES,
  [WEEKEND_GROUP_ID]: [],
}

const ITEMS_BY_GROUP: Record<string, MenuItemView[]> = {
  [LUNCH_GROUP_ID]: LUNCH_ITEMS,
  [DINNER_GROUP_ID]: DINNER_ITEMS,
  [WEEKEND_GROUP_ID]: [],
}

/** Flat index of every seeded item id → the item, for PATCH /owner/items/:itemId. */
const ITEM_INDEX: Record<string, MenuItemView> = {}
for (const list of Object.values(ITEMS_BY_GROUP)) {
  for (const item of list) ITEM_INDEX[item.id] = item
}

// ── Handlers ─────────────────────────────────────────────────────────────────────────────────────

/** 404 when a group id isn't one we seeded — mirrors SV-MENU-ERR-0002 (group not found). */
function groupOr404(id: string): MenuGroup {
  const group = GROUPS.find((g) => g.id === id)
  if (!group) {
    mockError({
      status: 404,
      code: 'SV-MENU-ERR-0002',
      message: 'This menu group no longer exists.',
      severity: 'not-found',
    })
  }
  return group
}

/** Build a MenuItemView from the POST/PATCH input body, filling the Money shape from minor units. */
function viewFromInput(id: string, input: MenuItemInput): MenuItemView {
  return {
    id,
    categoryId: input.categoryId,
    name: input.name,
    tag: input.tag,
    description: input.description,
    photoUrl: input.photoUrl,
    prepMinutes: input.prepMinutes,
    popular: input.popular,
    status: input.status,
    basePrice: input.basePriceMinor === null ? null : ngn(input.basePriceMinor),
    variationSetId: input.variationSetId,
    sideSetId: input.sideSetId,
    sortOrder: input.sortOrder,
  }
}

interface MockBulkRow {
  id: string
  ok: boolean
  code?: string
  message?: string
}

function bulkResult(action: string, results: MockBulkRow[]) {
  const succeeded = results.filter((r) => r.ok).length
  return { action, total: results.length, succeeded, failed: results.length - succeeded, results }
}

/** The group + list a dish id lives in (bulk handlers mutate the seed so the UI shows the change). */
function findItem(id: string): { groupId: string; list: MenuItemView[]; index: number } | null {
  for (const [groupId, list] of Object.entries(ITEMS_BY_GROUP)) {
    const index = list.findIndex((i) => i.id === id)
    if (index >= 0) return { groupId, list, index }
  }
  return null
}

registerMocks([
  // POST /owner/item-bulk — many dishes at once, per-dish results (SV-MENU-OK-0022).
  {
    method: 'POST',
    pattern: '/owner/item-bulk',
    handler: ({ body }: MockContext) => {
      const b = (body ?? {}) as { action?: string; ids?: string[]; payload?: { status?: string; categoryId?: string } }
      const action = b.action ?? ''
      if (!['duplicate', 'status', 'move-category', 'delete'].includes(action)) {
        throw mockError({ status: 422, code: 'SV-MENU-ERR-0009', message: 'That bulk action is not supported.' })
      }
      const ids = [...new Set(b.ids ?? [])]
      if (ids.length === 0) throw mockError({ status: 422, code: 'SV-MENU-ERR-0010', message: 'Nothing selected to update.' })
      const results: MockBulkRow[] = ids.map((id) => {
        const hit = findItem(id)
        const item = hit?.list[hit.index]
        if (!hit || !item) return { id, ok: false, code: 'SV-MENU-ERR-0003', message: "We couldn't find that item." }
        if (action === 'status') item.status = (b.payload?.status ?? 'available') as MenuItemView['status']
        if (action === 'move-category') {
          const cat = b.payload?.categoryId ?? ''
          if (!(CATEGORIES_BY_GROUP[hit.groupId] ?? []).some((c) => c.id === cat)) {
            return { id, ok: false, code: 'SV-MENU-ERR-0001', message: 'Please check the details you entered.' }
          }
          item.categoryId = cat
        }
        if (action === 'duplicate') {
          const copy = { ...item, id: `mi_new_${Math.random().toString(36).slice(2, 10)}`, name: `${item.name} (copy)` }
          hit.list.splice(hit.index + 1, 0, copy)
          ITEM_INDEX[copy.id] = copy
        }
        if (action === 'delete') hit.list.splice(hit.index, 1)
        return { id, ok: true }
      })
      return bulkResult(action, results)
    },
  },

  // POST /owner/menu-group-bulk — many menus at once: publish | unpublish | delete.
  {
    method: 'POST',
    pattern: '/owner/menu-group-bulk',
    handler: ({ body }: MockContext) => {
      const b = (body ?? {}) as { action?: string; ids?: string[] }
      const action = b.action ?? ''
      if (!['publish', 'unpublish', 'delete'].includes(action)) {
        throw mockError({ status: 422, code: 'SV-MENU-ERR-0009', message: 'That bulk action is not supported.' })
      }
      const ids = [...new Set(b.ids ?? [])]
      if (ids.length === 0) throw mockError({ status: 422, code: 'SV-MENU-ERR-0010', message: 'Nothing selected to update.' })
      const results: MockBulkRow[] = ids.map((id) => {
        const index = GROUPS.findIndex((g) => g.id === id)
        const group = GROUPS[index]
        if (!group) return { id, ok: false, code: 'SV-MENU-ERR-0002', message: "We couldn't find that menu." }
        if (action === 'delete') GROUPS.splice(index, 1)
        else group.live = action === 'publish'
        return { id, ok: true }
      })
      return bulkResult(action, results)
    },
  },

  // GET list of menu groups.
  {
    method: 'GET',
    pattern: '/owner/menu-groups',
    handler: (): MenuGroup[] => GROUPS,
  },

  // POST a new menu group — the "Create a menu" / "Add dishes manually" flow. Echoes the created group
  // with a fresh id so the manual editor can then POST its categories + items against it.
  {
    method: 'POST',
    pattern: '/owner/menu-groups',
    handler: ({ body }: MockContext): MenuGroup => {
      const input = (body ?? {}) as Partial<MenuGroupInput>
      return {
        id: `mg_new_${Math.random().toString(36).slice(2, 10)}`,
        branchId: input.branchId ?? null,
        name: input.name ?? 'New menu',
        color: input.color ?? null,
        zOrder: input.zOrder ?? GROUPS.length,
        live: input.live ?? false,
        schedule: input.schedule ?? '[]',
        createdAt: new Date().toISOString(),
      }
    },
  },

  // POST a category into a group — the manual editor resolves each distinct category to an id before
  // it posts the dishes. Echoes the created category with a fresh id and the next sort order.
  {
    method: 'POST',
    pattern: '/owner/menu-groups/:id/categories',
    handler: ({ params, body }: MockContext): MenuCategory => {
      const id = params.id ?? ''
      groupOr404(id)
      const input = (body ?? {}) as Partial<MenuCategory>
      const existing = CATEGORIES_BY_GROUP[id] ?? []
      return {
        id: `cat_new_${Math.random().toString(36).slice(2, 10)}`,
        name: input.name ?? 'New category',
        visible: input.visible ?? true,
        sortOrder: existing.length,
      }
    },
  },

  // GET one group's detail. Unknown id → 404 error fixture (SV-MENU-ERR-0002).
  {
    method: 'GET',
    pattern: '/owner/menu-groups/:id',
    handler: ({ params }: MockContext): MenuGroup => groupOr404(params.id ?? ''),
  },

  // PATCH a group (the menu-list Live toggle + rename). The backend replaces the whole object; echo
  // the merged group back. Unknown id → 404 (SV-MENU-ERR-0002).
  {
    method: 'PATCH',
    pattern: '/owner/menu-groups/:id',
    handler: ({ params, body }: MockContext): MenuGroup => {
      const existing = groupOr404(params.id ?? '')
      const input = body as MenuGroupInput
      return {
        ...existing,
        branchId: input.branchId,
        name: input.name,
        color: input.color,
        zOrder: input.zOrder,
        live: input.live ?? existing.live,
        schedule: input.schedule,
      }
    },
  },

  // DELETE a group — the menu-list "Delete menu" action. No body on success.
  {
    method: 'DELETE',
    pattern: '/owner/menu-groups/:id',
    handler: (): null => null,
  },

  // GET a group's categories.
  {
    method: 'GET',
    pattern: '/owner/menu-groups/:id/categories',
    handler: ({ params }: MockContext): MenuCategory[] => {
      const id = params.id ?? ''
      groupOr404(id) // 404 for unknown group, consistent with the backend gate
      return CATEGORIES_BY_GROUP[id] ?? []
    },
  },

  // GET a group's items (the dishes table).
  {
    method: 'GET',
    pattern: '/owner/menu-groups/:id/items',
    handler: ({ params }: MockContext): MenuItemView[] => {
      const id = params.id ?? ''
      groupOr404(id)
      return ITEMS_BY_GROUP[id] ?? []
    },
  },

  // POST a new dish into a group — echoes the created item with a fresh id (SV-MENU-OK-0008).
  {
    method: 'POST',
    pattern: '/owner/menu-groups/:id/items',
    handler: ({ params, body }: MockContext): MenuItemView => {
      const id = params.id ?? ''
      groupOr404(id)
      const input = body as MenuItemInput
      const newId = `mi_new_${Math.random().toString(36).slice(2, 10)}`
      return viewFromInput(newId, input)
    },
  },

  // POST a variation set (sizes) into a group — echoes the created set with fresh ids
  // (SV-MENU-OK-0013). Empty name or no rows → SV-MENU-ERR-0001; unknown group → SV-MENU-ERR-0002.
  {
    method: 'POST',
    pattern: '/owner/menu-groups/:id/variation-sets',
    handler: ({ params, body }: MockContext): VariationSetView => {
      const id = params.id ?? ''
      groupOr404(id)
      const input = (body ?? {}) as Partial<VariationSetInput>
      const rows = input.variations ?? []
      if (!input.name?.trim() || rows.length === 0) {
        mockError({
          status: 400,
          code: 'SV-MENU-ERR-0001',
          message: 'A variation set needs a name and at least one size.',
          severity: 'body-validation',
        })
      }
      const setId = `vs_new_${Math.random().toString(36).slice(2, 10)}`
      return {
        id: setId,
        groupId: id,
        name: input.name!.trim(),
        variations: rows.map((v, i) => ({
          id: `${setId}_v${i}`,
          label: v.label,
          price: v.priceMinor == null ? null : ngn(v.priceMinor),
        })),
        createdAt: new Date().toISOString(),
      }
    },
  },

  // POST a side set (add-ons) into a group — echoes the created set with fresh ids (SV-MENU-OK-0013).
  // Empty name or no rows → SV-MENU-ERR-0001; unknown group → SV-MENU-ERR-0002.
  {
    method: 'POST',
    pattern: '/owner/menu-groups/:id/side-sets',
    handler: ({ params, body }: MockContext): SideSetView => {
      const id = params.id ?? ''
      groupOr404(id)
      const input = (body ?? {}) as Partial<SideSetInput>
      const rows = input.sides ?? []
      if (!input.name?.trim() || rows.length === 0) {
        mockError({
          status: 400,
          code: 'SV-MENU-ERR-0001',
          message: 'An add-on set needs a name and at least one add-on.',
          severity: 'body-validation',
        })
      }
      const setId = `ss_new_${Math.random().toString(36).slice(2, 10)}`
      return {
        id: setId,
        groupId: id,
        name: input.name!.trim(),
        sides: rows.map((s, i) => ({
          id: `${setId}_s${i}`,
          label: s.label,
          price: ngn(s.priceMinor ?? 0),
        })),
        createdAt: new Date().toISOString(),
      }
    },
  },

  // GET a group's variation sets.
  {
    method: 'GET',
    pattern: '/owner/menu-groups/:id/variation-sets',
    handler: ({ params }: MockContext): VariationSetView[] => {
      groupOr404(params.id ?? '')
      return []
    },
  },

  // GET a group's side sets.
  {
    method: 'GET',
    pattern: '/owner/menu-groups/:id/side-sets',
    handler: ({ params }: MockContext): SideSetView[] => {
      groupOr404(params.id ?? '')
      return []
    },
  },

  // PATCH a dish — the backend replaces the whole object; echo it back (SV-MENU-OK-0009).
  // Unknown item id → 404 (SV-MENU-ERR-0003, item not found).
  {
    method: 'PATCH',
    pattern: '/owner/items/:itemId',
    handler: ({ params, body }: MockContext): MenuItemView => {
      const itemId = params.itemId ?? ''
      if (!ITEM_INDEX[itemId]) {
        mockError({
          status: 404,
          code: 'SV-MENU-ERR-0003',
          message: 'This dish no longer exists.',
          severity: 'not-found',
        })
      }
      return viewFromInput(itemId, body as MenuItemInput)
    },
  },

  // DELETE a dish — the backend returns no body on success. Unknown id is still a soft success here
  // (the screen just drops the row); a seeded id resolves to null (no content).
  {
    method: 'DELETE',
    pattern: '/owner/items/:itemId',
    handler: (): null => null,
  },
])
