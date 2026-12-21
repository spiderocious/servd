import type { GuestCategory } from '../../../data/types'

/**
 * Search across the menu: a dish matches when the query appears (case-insensitive) in its name,
 * description, tag, or its category's name. Returns only categories that still have matches, so the
 * results page renders the same sections the storefront does, just narrowed.
 */
export function filterMenu(categories: GuestCategory[], query: string): GuestCategory[] {
  const q = query.trim().toLowerCase()
  if (!q) return categories
  const hit = (s: string | null | undefined) => (s ?? '').toLowerCase().includes(q)
  return categories
    .map((c) => ({
      ...c,
      items: c.items.filter((it) => hit(it.name) || hit(it.description) || hit(it.tag) || hit(c.name)),
    }))
    .filter((c) => c.items.length > 0)
}
