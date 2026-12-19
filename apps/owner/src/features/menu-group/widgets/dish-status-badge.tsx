import { Badge } from '@servd/ui'
import type { MenuItemStatus } from '../types/menu'

/**
 * Maps a dish status to the shared `Badge`. Ported from `DishStatusPill`
 * (`owner-menu-group-screen.tsx:189`): available → positive (green), sold_out → negative (pink),
 * hidden → default (grey). App-local because the status→variant mapping is menu-domain specific.
 */
export function DishStatusBadge({ status }: { status: MenuItemStatus }) {
  if (status === 'sold_out') return <Badge variant="negative">Sold out</Badge>
  if (status === 'hidden') return <Badge variant="default">Hidden</Badge>
  return <Badge variant="positive">Available</Badge>
}
