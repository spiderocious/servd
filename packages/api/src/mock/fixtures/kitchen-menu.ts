/**
 * Kitchen menu availability fixtures:
 *   GET  /kitchen/items          (EP.KITCHEN_ITEMS)        → KitchenItemView[]
 *   POST /kitchen/availability   (EP.KITCHEN_AVAILABILITY) → 204 (mutates the seed)
 *
 * Backs the Kitchen · Menu screen (apps/kitchen/src/features/kitchen-menu). Dishes mirror the owner
 * menu-groups seed's names/groups for cross-screen consistency. A few carry sizes (variations) and
 * add-ons (sides) so the "Sizes & options" drawer has content; a few are seeded sold-out / unavailable
 * so the take-off-menu and filter states render. State is module-level so toggles persist across the
 * session (same pattern as staff-orders).
 */

import { registerMocks, mockError, type MockContext } from '../mock-registry'

type DishStatus = 'available' | 'sold_out' | 'unavailable'

interface KitchenOptionView {
  id: string
  label: string
  state: DishStatus
  until: string | null
}

interface KitchenItemView {
  itemId: string
  name: string
  groupId: string
  groupName: string
  state: DishStatus
  until: string | null
  variations: KitchenOptionView[]
  sides: KitchenOptionView[]
}

interface AvailabilityInput {
  targetKind: 'item' | 'variation' | 'side'
  targetId: string
  state: DishStatus
  until: string | null
}

const GROUP_PEPPERSOUP = 'grp_peppersoups'
const GROUP_RICE = 'grp_rice_swallow'
const GROUP_GRILLS = 'grp_grills'
const GROUP_DRINKS = 'grp_drinks'

function opt(id: string, label: string, state: DishStatus = 'available'): KitchenOptionView {
  return { id, label, state, until: null }
}

const ITEMS: KitchenItemView[] = [
  // Peppersoups
  {
    itemId: 'itm_catfish', name: 'Catfish peppersoup', groupId: GROUP_PEPPERSOUP, groupName: 'Peppersoups',
    state: 'available', until: null,
    variations: [opt('var_catfish_sm', 'Small'), opt('var_catfish_lg', 'Large')],
    sides: [opt('side_extra_fish', 'Extra fish')],
  },
  {
    itemId: 'itm_goat', name: 'Goat meat peppersoup', groupId: GROUP_PEPPERSOUP, groupName: 'Peppersoups',
    state: 'sold_out', until: null, variations: [], sides: [],
  },
  {
    itemId: 'itm_chicken_pep', name: 'Chicken peppersoup', groupId: GROUP_PEPPERSOUP, groupName: 'Peppersoups',
    state: 'available', until: null, variations: [], sides: [],
  },
  // Rice & Swallow
  {
    itemId: 'itm_jollof', name: 'Jollof rice & chicken', groupId: GROUP_RICE, groupName: 'Rice & Swallow',
    state: 'available', until: null,
    variations: [opt('var_jollof_reg', 'Regular'), opt('var_jollof_large', 'Large')],
    sides: [opt('side_plantain', 'Fried plantain'), opt('side_moimoi', 'Moi moi', 'sold_out')],
  },
  {
    itemId: 'itm_friedrice', name: 'Fried rice & turkey', groupId: GROUP_RICE, groupName: 'Rice & Swallow',
    state: 'available', until: null, variations: [], sides: [opt('side_coleslaw', 'Coleslaw')],
  },
  {
    itemId: 'itm_poundedyam', name: 'Pounded yam & egusi', groupId: GROUP_RICE, groupName: 'Rice & Swallow',
    state: 'available', until: null, variations: [], sides: [],
  },
  {
    itemId: 'itm_amala', name: 'Amala & ewedu', groupId: GROUP_RICE, groupName: 'Rice & Swallow',
    state: 'unavailable', until: null, variations: [], sides: [],
  },
  // Grills
  {
    itemId: 'itm_suya', name: 'Beef suya', groupId: GROUP_GRILLS, groupName: 'Grills',
    state: 'available', until: null,
    variations: [opt('var_suya_stick', 'Per stick'), opt('var_suya_plate', 'Plate')],
    sides: [opt('side_onions', 'Extra onions'), opt('side_yaji', 'Extra yaji')],
  },
  {
    itemId: 'itm_tilapia', name: 'Grilled tilapia', groupId: GROUP_GRILLS, groupName: 'Grills',
    state: 'available', until: null, variations: [], sides: [],
  },
  {
    itemId: 'itm_asun', name: 'Asun (peppered goat)', groupId: GROUP_GRILLS, groupName: 'Grills',
    state: 'available', until: null, variations: [], sides: [],
  },
  // Drinks
  {
    itemId: 'itm_chapman', name: 'Chapman', groupId: GROUP_DRINKS, groupName: 'Drinks',
    state: 'available', until: null, variations: [], sides: [],
  },
  {
    itemId: 'itm_zobo', name: 'Zobo', groupId: GROUP_DRINKS, groupName: 'Drinks',
    state: 'available', until: null, variations: [], sides: [],
  },
]

function applyAvailability(input: AvailabilityInput) {
  if (input.targetKind === 'item') {
    const item = ITEMS.find((i) => i.itemId === input.targetId)
    if (!item) throw mockError({ status: 404, code: 'SV-ITEM-404', message: 'Dish not found.' })
    item.state = input.state
    item.until = input.until
    return
  }
  const key = input.targetKind === 'variation' ? 'variations' : 'sides'
  for (const item of ITEMS) {
    const found = item[key].find((o) => o.id === input.targetId)
    if (found) {
      found.state = input.state
      found.until = input.until
      return
    }
  }
  throw mockError({ status: 404, code: 'SV-OPTION-404', message: 'Option not found.' })
}

registerMocks([
  {
    method: 'GET',
    pattern: '/kitchen/items',
    handler: (): KitchenItemView[] =>
      ITEMS.map((i) => ({ ...i, variations: i.variations.map((v) => ({ ...v })), sides: i.sides.map((s) => ({ ...s })) })),
  },
  {
    method: 'POST',
    pattern: '/kitchen/availability',
    handler: ({ body }: MockContext): null => {
      applyAvailability((body ?? {}) as AvailabilityInput)
      return null
    },
  },
])
