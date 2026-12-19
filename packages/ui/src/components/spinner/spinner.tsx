import { cn } from '@servd/core'
import { Loader2 } from '@icons'
import type { HTMLAttributes } from 'react'

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = { sm: 16, md: 24, lg: 32 } as const

/**
 * Spinner — the loading indicator. Ported from the old frontend `ui/components/spinner.tsx`;
 * same design + behavior, Tailwind in v4 shorthand. `role="status"` with an sr-only "Loading…".
 */
export function Spinner({ size = 'md', className, ...rest }: Readonly<SpinnerProps>) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn('flex items-center justify-center', className)}
      {...rest}
    >
      <Loader2 size={sizeMap[size]} className="animate-spin text-brand" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}
