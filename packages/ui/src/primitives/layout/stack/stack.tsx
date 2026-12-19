import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { Flex } from '../flex/flex'
import type { SpaceKey, Align } from '../_layout/scales'

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element. Default `div`. */
  as?: ElementType
  /** Gap between stacked children — spacing key (4pt grid). */
  gap?: SpaceKey
  /** Cross-axis (horizontal) alignment. */
  align?: Align
  children?: ReactNode
}

/**
 * Stack — a vertical `Flex` shorthand (`direction="col"`). The default for stacking fields,
 * list items, or sections down the page. Token-only `gap` + `align`.
 */
export function Stack({ gap, align, children, ...rest }: Readonly<StackProps>) {
  return (
    <Flex direction="col" gap={gap} align={align} {...rest}>
      {children}
    </Flex>
  )
}
