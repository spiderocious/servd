import type { Money } from '@servd/core'

/**
 * Menu-domain view + input types. Ported verbatim from the old
 * `frontend/src/features/owner/types/menu.ts` — the backend replaces the whole object on PATCH (it
 * does NOT merge a partial), so every mutation reconstructs the full input from the current view via
 * `itemToInput`. These live with the feature (not `@servd/core`) until a menu domain is promoted.
 */

export interface MenuGroup {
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

export interface MenuCategory {
  id: string
  name: string
  visible: boolean
  sortOrder: number
}

export type MenuItemStatus = 'available' | 'sold_out' | 'hidden'

export interface MenuItemView {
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

export interface MenuGroupInput {
  branchId: string | null
  name: string
  color: string | null
  zOrder: number
  live: boolean | null
  schedule: string
}

export interface MenuItemInput {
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

/**
 * Variation sets (sizes) and side sets (add-ons). Composed once per menu group and shared/reusable
 * across items in that group; an item attaches one by id via `MenuItemInput.variationSetId`/`sideSetId`.
 * A variation row's `priceMinor` may be null ("not offered in this size"); a side's defaults to 0 (free).
 */
export interface VariationSetInput {
  name: string
  variations: Array<{ label: string; priceMinor: number | null; sortOrder?: number }>
}

export interface SideSetInput {
  name: string
  sides: Array<{ label: string; priceMinor: number; sortOrder?: number }>
}

export interface VariationSetView {
  id: string
  groupId: string
  name: string
  variations: Array<{ id: string; label: string; price: Money | null }>
  createdAt: string
}

export interface SideSetView {
  id: string
  groupId: string
  name: string
  sides: Array<{ id: string; label: string; price: Money | null }>
  createdAt: string
}

export function groupToInput(g: MenuGroup): MenuGroupInput {
  return {
    branchId: g.branchId,
    name: g.name,
    color: g.color,
    zOrder: g.zOrder,
    live: g.live,
    schedule: g.schedule,
  }
}

export function itemToInput(i: MenuItemView): MenuItemInput {
  return {
    categoryId: i.categoryId,
    name: i.name,
    tag: i.tag,
    description: i.description,
    photoUrl: i.photoUrl,
    prepMinutes: i.prepMinutes,
    popular: i.popular,
    status: i.status,
    basePriceMinor: i.basePrice ? Number(i.basePrice.amount) : null,
    variationSetId: i.variationSetId,
    sideSetId: i.sideSetId,
    sortOrder: i.sortOrder,
  }
}
