/**
 * A single dish being entered in the manual editor.
 *
 * Variations (sizes) and add-ons are modelled here (Figma 2216:18628) and NOW PERSIST: on publish each
 * dish with filled variation/add-on rows POSTs a variation set / side set to the menu group, and the
 * returned ids are attached to the item (see api/use-publish-dishes.ts). A dish with variations is priced
 * by them (flat `basePriceMinor` goes null); a dish without still sends a flat price. Rows left blank are
 * ignored. (Was FLAG-15 — resolved once the backend shipped the set-create routes.)
 */
export interface DishOption {
  id: string
  name: string
  price: string
}

export interface DishDraft {
  id: string
  name: string
  category: string
  prepTime: string
  description: string
  price: string
  available: boolean
  /** Uploaded photo URL (R2 public URL from `POST /owner/uploads` kind `menu-photo`); saved as `photoUrl`. */
  photoUrl: string | null
  /** UI-only: a photo upload is in flight — publishing waits for it so the URL isn't lost. */
  photoUploading: boolean
  /** UI-only (not persisted yet, FLAG-15). */
  variations: DishOption[]
  /** UI-only (not persisted yet, FLAG-15). */
  addOns: DishOption[]
}

export const PREP_TIMES = [
  '5 mins',
  '10 mins',
  '15 mins',
  '20 mins',
  '25 mins',
  '30 mins',
  '45 mins',
  '60 mins',
] as const

let uid = 0
const nextId = () => `draft-${++uid}`

export function emptyDish(): DishDraft {
  return {
    id: nextId(),
    name: '',
    category: '',
    prepTime: '15 mins',
    description: '',
    price: '',
    available: true,
    photoUrl: null,
    photoUploading: false,
    variations: [],
    addOns: [],
  }
}

export function emptyOption(): DishOption {
  return { id: nextId(), name: '', price: '' }
}

export function prepMinutesFromLabel(label: string): number | null {
  const n = Number.parseInt(label, 10)
  return Number.isFinite(n) ? n : null
}

export function priceToMinor(price: string): number | null {
  const n = Number(price.replace(/,/g, ''))
  if (!Number.isFinite(n) || n <= 0) return null
  return Math.round(n * 100)
}

/** One-line summary for a collapsed dish row (e.g. "Peppersoup · ₦5,500 · 20 mins"). */
export function dishSummary(dish: DishDraft): string {
  return [dish.category || 'No category', dish.price ? `₦${dish.price}` : null, dish.prepTime]
    .filter(Boolean)
    .join(' · ')
}
