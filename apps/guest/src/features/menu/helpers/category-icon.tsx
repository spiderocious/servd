import type { ReactNode } from 'react'
import { Cake, Goblet, Medal, Utensils } from '@icons'

/**
 * The glyph on a storefront category chip (Figma shows one per category). The backend has no category
 * icon, so it is picked from the name: Popular → medal, drinks → goblet, sweets → cake, mains/soups →
 * fork-and-knife. Anything else gets no icon (like "Beans" in the design).
 */
export function categoryIcon(id: string, name: string): ReactNode {
  if (id === 'popular') return <Medal size={16} />
  const n = name.toLowerCase()
  if (/(drink|wine|bar\b|beer|juice|cocktail|smoothie|beverage|spirit)/.test(n)) return <Goblet size={16} />
  if (/(cake|pastr|dessert|bake|sweet)/.test(n)) return <Cake size={16} />
  if (/(soup|special|rice|swallow|grill|main|starter|side|breakfast|lunch|dinner|pepper)/.test(n)) return <Utensils size={16} />
  return undefined
}
