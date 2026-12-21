import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface StoreChipProps {
  label: string
  active?: boolean
  /** Leading 16px icon (the category glyph). */
  icon?: ReactNode
  /** Trailing icon, e.g. the "More" chevron. */
  trailingIcon?: ReactNode
  /** `md` (40px) on tablet/desktop; `sm` (24px, 11px text) for the phone strip. Default `md`. */
  size?: 'sm' | 'md'
  onClick?: () => void
  className?: string
}

/**
 * StoreChip — the storefront's category chip (Figma Storefront 105:21863…): a borderless `page` pill with
 * an optional icon; the active chip is the brand fill. Guest-only and separate from `CategoryPill` (which
 * the owner/waiter apps use with a bordered 34px look) per the shared-vs-separate rule.
 */
export function StoreChip({
  label,
  active = false,
  icon,
  trailingIcon,
  size = 'md',
  onClick,
  className,
}: Readonly<StoreChipProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-pill font-medium transition-colors',
        size === 'md' ? 'h-10 gap-2 px-4 text-sm leading-5' : 'h-6 gap-1 px-2.5 text-[11px] leading-4',
        active ? 'bg-brand text-text-on-dark' : 'bg-page text-text hover:bg-nav-item-active',
        className,
      )}
    >
      {icon ? <span className={cn('flex shrink-0', size === 'md' ? 'size-4' : 'size-3')}>{icon}</span> : null}
      {label}
      {trailingIcon ? <span className="flex size-4 shrink-0">{trailingIcon}</span> : null}
    </button>
  )
}
