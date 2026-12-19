import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { Flex } from '../flex/flex'
import type { SpaceKey, Align, Justify } from '../_layout/scales'

export interface RowProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element. Default `div`. */
  as?: ElementType
  /** Gap between children — spacing key (4pt grid). */
  gap?: SpaceKey
  /** Cross-axis (vertical) alignment. Defaults to `center` — the common case for a row. */
  align?: Align
  /** Main-axis distribution. */
  justify?: Justify
  children?: ReactNode
}

/**
 * Row — a horizontal `Flex` shorthand, cross-aligned `center` by default (the usual want for a
 * toolbar / label+value / icon+text row). Token-only `gap` + `align` + `justify`.
 */
export function Row({ gap, align = 'center', justify, children, ...rest }: Readonly<RowProps>) {
  return (
    <Flex direction="row" gap={gap} align={align} justify={justify} {...rest}>
      {children}
    </Flex>
  )
}
