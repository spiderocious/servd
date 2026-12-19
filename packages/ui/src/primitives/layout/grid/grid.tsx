import { cn } from '@servd/core'
import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import {
  GAP,
  GRID_COLS_BASE,
  GRID_COLS_MD,
  GRID_COLS_LG,
  GRID_FLOW,
  type SpaceKey,
  type GridCols,
  type GridFlow,
} from '../_layout/scales'

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element. Default `div`. */
  as?: ElementType
  /** Column count, or a responsive object `{ base, md, lg }`. */
  cols?: GridCols
  /** Gap between cells — spacing key (4pt grid). */
  gap?: SpaceKey
  /** Grid auto-flow. */
  flow?: GridFlow
  children?: ReactNode
}

function colClasses(cols: GridCols | undefined): string[] {
  if (cols === undefined) return []
  if (typeof cols === 'number') return [GRID_COLS_BASE[cols]]
  const out: string[] = []
  if (cols.base !== undefined) out.push(GRID_COLS_BASE[cols.base])
  if (cols.md !== undefined) out.push(GRID_COLS_MD[cols.md])
  if (cols.lg !== undefined) out.push(GRID_COLS_LG[cols.lg])
  return out
}

/**
 * Grid — the CSS-grid primitive. `cols` is a fixed count or a responsive `{ base, md, lg }`
 * object; `gap` is a token spacing key. Token-only — no arbitrary track definitions.
 */
export function Grid({ as, cols, gap, flow, className, children, ...rest }: Readonly<GridProps>) {
  const Tag = as ?? 'div'

  return (
    <Tag
      className={cn(
        'grid',
        ...colClasses(cols),
        gap !== undefined && GAP[gap],
        flow !== undefined && GRID_FLOW[flow],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
