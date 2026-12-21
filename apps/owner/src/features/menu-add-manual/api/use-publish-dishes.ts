import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { ApiError, resolveError } from '@servd/core'
import type {
  MenuCategory,
  MenuGroup,
  MenuItemView,
  SideSetView,
  VariationSetView,
} from '../../menu-group/types/menu'
import { prepMinutesFromLabel, priceToMinor } from '../types/draft'
import type { DishDraft, DishOption } from '../types/draft'

/** A draft option counts only when it has a label; blank rows the user never filled are ignored. */
function realOptions(options: DishOption[]): DishOption[] {
  return options.filter((o) => o.name.trim().length > 0)
}

export interface PublishResult {
  groupId: string
}

/**
 * The manual editor's publish flow, imperative because it is inherently sequential and depends on ids
 * produced by earlier calls (group → categories → items):
 *   1. create the menu group (unless one already exists for this draft)
 *   2. resolve every distinct category to an id exactly once (create the ones that don't exist)
 *   3. for each dish, POST its variation set (sizes) and/or side set (add-ons) if it has any, then
 *   4. create the dish against its resolved category, attaching the returned set ids.
 *
 * Sets are composed per group and attached to the item by id (`variationSetId`/`sideSetId`). A dish with
 * ≥1 variation sends `basePriceMinor: null` (its price comes from the variations); a dish with none still
 * sends a real `basePriceMinor` (the item validator requires one-or-the-other). Returns the group id so
 * the caller can route into it.
 */
export function usePublishDishes() {
  const qc = useQueryClient()
  const [saving, setSaving] = useState(false)
  const [groupId, setGroupId] = useState<string | null>(null)

  async function ensureGroup(name: string): Promise<string | null> {
    if (groupId) return groupId
    const res = await apiClient.post<MenuGroup>(EP.OWNER_MENU_GROUPS, { name })
    if (!res) return null
    setGroupId(res.id)
    return res.id
  }

  /**
   * Publish `dishes` into a new (or the pending) group named `menuName`.
   * Returns the group id on success, or throws an ApiError the caller turns into a toast.
   */
  async function publish(menuName: string, dishes: DishDraft[]): Promise<PublishResult> {
    setSaving(true)
    try {
      const gid = await ensureGroup(menuName)
      if (!gid) throw new Error('no-group')

      // Resolve each category id once per publish, independent of React's async state.
      const resolvedByName = new Map<string, string>()
      for (const dish of dishes) {
        const key = dish.category.trim().toLowerCase()
        let categoryId = resolvedByName.get(key)
        if (!categoryId) {
          const cat = await apiClient.post<MenuCategory>(EP.OWNER_MENU_GROUP_CATEGORIES(gid), {
            name: dish.category.trim(),
            visible: true,
            sortOrder: resolvedByName.size,
          })
          categoryId = cat?.id
          if (categoryId) resolvedByName.set(key, categoryId)
        }
        if (!categoryId) continue

        // Compose this dish's sets first; attach the returned ids to the item below.
        const variations = realOptions(dish.variations)
        const addOns = realOptions(dish.addOns)

        let variationSetId: string | null = null
        if (variations.length > 0) {
          const set = await apiClient.post<VariationSetView>(
            EP.OWNER_MENU_GROUP_VARIATION_SETS(gid),
            {
              name: `${dish.name.trim() || 'Dish'} sizes`,
              variations: variations.map((v, i) => ({
                label: v.name.trim(),
                priceMinor: priceToMinor(v.price),
                sortOrder: i,
              })),
            },
          )
          variationSetId = set?.id ?? null
        }

        let sideSetId: string | null = null
        if (addOns.length > 0) {
          const set = await apiClient.post<SideSetView>(EP.OWNER_MENU_GROUP_SIDE_SETS(gid), {
            name: `${dish.name.trim() || 'Dish'} add-ons`,
            sides: addOns.map((a, i) => ({
              label: a.name.trim(),
              priceMinor: priceToMinor(a.price) ?? 0,
              sortOrder: i,
            })),
          })
          sideSetId = set?.id ?? null
        }

        await apiClient.post<MenuItemView>(EP.OWNER_MENU_GROUP_ITEMS(gid), {
          categoryId,
          name: dish.name.trim(),
          tag: null,
          description: dish.description.trim() || null,
          photoUrl: dish.photoUrl,
          prepMinutes: prepMinutesFromLabel(dish.prepTime),
          popular: false,
          status: dish.available ? 'available' : 'sold_out',
          // A dish with a variation set is priced by its variations; otherwise it needs a flat price.
          basePriceMinor: variationSetId ? null : priceToMinor(dish.price),
          variationSetId,
          sideSetId,
          sortOrder: 0,
        })
      }

      // Make the group LIVE as the final step, once all its categories + items exist — the button
      // says "Publish", so guests must actually be able to see it (O05: it previously created the
      // group as a draft `live:false` and guests got SV-MENU-ERR-0004 until it was separately flipped
      // live). Doing it last means a guest never catches a live-but-empty menu mid-publish.
      await apiClient.patch<MenuGroup>(EP.OWNER_MENU_GROUP(gid), { live: true })

      await qc.invalidateQueries({ queryKey: ['owner', 'menu-groups'] })
      return { groupId: gid }
    } finally {
      setSaving(false)
    }
  }

  return { publish, saving }
}

/** Narrow an unknown error to a human message for a toast. */
export function publishErrorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? resolveError(err).message : fallback
}
