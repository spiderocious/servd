import { cn } from '@servd/core'
import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { GAP, ALIGN, JUSTIFY, type SpaceKey, type Align, type Justify } from '../_layout/scales'

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element. Default `div`. */
  as?: ElementType
  /** Main-axis direction. */
  direction?: 'row' | 'col'
  /** Gap between children — spacing key (4pt grid). */
  gap?: SpaceKey
  /** Cross-axis alignment (`align-items`). */
  align?: Align
  /** Main-axis distribution (`justify-content`). */
  justify?: Justify
  /** Allow children to wrap onto multiple lines. */
  wrap?: boolean
  /** Use `inline-flex` instead of `flex`. */
  inline?: boolean
  children?: ReactNode
}

/**
 * Flex — the flexbox primitive. `Stack` (column) and `Row` (row) are shorthands over it.
 * Token-only: `gap` is a spacing key, `align`/`justify` are named options. No raw classes.
 */
export function Flex({
  as,
  direction = 'row',
  gap,
  align,
  justify,
  wrap = false,
  inline = false,
  className,
  children,
  ...rest
}: Readonly<FlexProps>) {
  const Tag = as ?? 'div'

  return (
    <Tag
      className={cn(
        inline ? 'inline-flex' : 'flex',
        direction === 'row' ? 'flex-row' : 'flex-col',
        gap !== undefined && GAP[gap],
        align !== undefined && ALIGN[align],
        justify !== undefined && JUSTIFY[justify],
        wrap && 'flex-wrap',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
