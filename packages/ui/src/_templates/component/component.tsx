// TEMPLATE — the component implementation. Rules:
//   • Tailwind lives ONLY here (and other @servd/ui files), in v4 shorthand against the theme
//     (`bg-brand`, `text-text-muted`) — never `bg-[var(--color-...)]` arbitrary values.
//   • Use `cn` from @servd/core; use layout primitives for structure once they exist.
//   • No data fetching, no @servd/api import, no business logic. Data comes in via props.
//   • Derive props from REAL usage in the old frontend (grep the call sites) — see RFC #2 §6.

import { cn } from '@servd/core'
import type { HTMLAttributes, ReactNode } from 'react'

export interface ComponentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

export function Component({ className, children, ...rest }: Readonly<ComponentProps>) {
  return (
    <div className={cn('', className)} {...rest}>
      {children}
    </div>
  )
}
