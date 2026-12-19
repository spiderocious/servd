import { cn } from '@servd/core'
import { type SpaceKey } from '../_layout/scales'

export interface SpacerProps {
  /** Fixed spacer size — a spacing key (4pt grid). Ignored when `grow` is set. */
  size?: SpaceKey
  /** Flexible spacer: fills available space in a flex container (`flex-1`). */
  grow?: boolean
}

// Fixed-size spacer classes as literals (both axes, so it works in a row or a column).
const SIZE: Record<SpaceKey, string> = {
  1: 'h-1 w-1',
  2: 'h-2 w-2',
  3: 'h-3 w-3',
  4: 'h-4 w-4',
  5: 'h-5 w-5',
  6: 'h-6 w-6',
  8: 'h-8 w-8',
  10: 'h-10 w-10',
  12: 'h-12 w-12',
  16: 'h-16 w-16',
}

/**
 * Spacer — inserts space in a layout. Either a fixed `size` (a spacing-grid box) or `grow`
 * (a flexible `flex-1` filler that pushes siblings apart in a `Flex`/`Row`/`Stack`). Token-only.
 */
export function Spacer({ size, grow = false }: Readonly<SpacerProps>) {
  return (
    <span
      aria-hidden="true"
      className={cn(grow ? 'flex-1' : size !== undefined && SIZE[size])}
    />
  )
}
