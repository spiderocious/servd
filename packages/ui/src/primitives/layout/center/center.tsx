import { cn } from '@servd/core'
import type { ElementType, HTMLAttributes, ReactNode } from 'react'

export interface CenterProps extends HTMLAttributes<HTMLElement> {
  /** Render as a different element. Default `div`. */
  as?: ElementType
  /** Use `inline-grid` instead of `grid`. */
  inline?: boolean
  children?: ReactNode
}

/**
 * Center — centers its children on both axes (`grid` + `place-items-center`). The go-to for a
 * spinner in a panel, an empty-state illustration, or a lone CTA. No tokens; purely structural.
 */
export function Center({ as, inline = false, className, children, ...rest }: Readonly<CenterProps>) {
  const Tag = as ?? 'div'

  return (
    <Tag
      className={cn(inline ? 'inline-grid' : 'grid', 'place-items-center', className)}
      {...rest}
    >
      {children}
    </Tag>
  )
}
