import { cn } from '@servd/core'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'lg' | 'md' | 'sm'
/** Text weight. `semibold` is the Servd default; `medium` absorbs the old `PillButton` (45 call sites). */
export type ButtonWeight = 'semibold' | 'medium'

export interface ButtonClassOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  weight?: ButtonWeight
  fullWidth?: boolean
  /** Square icon-only geometry (width = height, no horizontal padding). */
  iconOnly?: boolean
}

/**
 * The single source of truth for Button-family visuals. `Button` (a `<button>`) and `LinkButton`
 * (an `<a>`) both compute their classes here, so the two can never drift — required by RFC #4 §2.5.
 * Tailwind v4 shorthand against the theme tokens; the shape is already a pill (`rounded-pill`), matching
 * the old frontend `Button` and the old `PillButton` (`rounded-full`) — so the only real gaps the 45
 * `PillButton` sites exposed were the lighter `weight` and the shared affordance, both covered here.
 */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  weight = 'semibold',
  fullWidth = false,
  iconOnly = false,
}: Readonly<ButtonClassOptions> = {}): string {
  return cn(
    // whitespace-nowrap: a label must never wrap onto a second line inside a fixed-height pill (A-10).
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-pill transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    weight === 'semibold' ? 'font-semibold' : 'font-medium',
    // Height + text come from size; icon-only drops horizontal padding and squares the box.
    // lg (44px, 15/20) is the full-page state size (404 / error screens).
    size === 'lg' && (iconOnly ? 'h-11 w-11 text-[15px] leading-5' : 'h-11 px-[22px] text-[15px] leading-5'),
    size === 'md' && (iconOnly ? 'h-[38px] w-[38px] text-sm leading-5' : 'h-[38px] px-4 text-sm leading-5'),
    size === 'sm' && (iconOnly ? 'h-8 w-8 text-[13px] leading-[18px]' : 'h-8 px-3 text-[13px] leading-[18px]'),
    variant === 'primary' && ['bg-brand text-white', 'hover:bg-brand-hover active:bg-brand-hover'],
    variant === 'secondary' && ['bg-transparent text-text border border-border', 'hover:bg-action-secondary-hover'],
    variant === 'danger' && ['bg-destructive text-white', 'hover:bg-destructive-hover'],
    variant === 'ghost' && ['bg-transparent text-text', 'hover:bg-action-ghost-hover'],
    fullWidth && 'w-full',
  )
}
