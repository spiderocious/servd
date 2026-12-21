import { cn } from '@servd/core'
import type { HTMLAttributes, ReactNode } from 'react'

export interface NavItemProps extends HTMLAttributes<HTMLButtonElement> {
  /** Leading icon (rendered in a 16px slot). */
  icon: ReactNode
  /** Item label; hidden when `collapsed`. */
  label: string
  /**
   * Optional trailing badge. A number shows a count pill (`99+` above 99); a string shows a label
   * pill (e.g. "New"). Pass a node for a custom badge (icon + text). `0`/empty hides it.
   */
  badge?: number | string | ReactNode
  /** Visual state; `active` highlights with the neutral nav-active treatment. */
  state?: 'default' | 'hover' | 'active'
  /** Rail-collapsed mode: icon only, centered. */
  collapsed?: boolean
  /** Reserves trailing space for a sub-nav affordance (folds the old `pr-[36px]` screen hack). */
  hasSubnav?: boolean
  as?: 'button' | 'a'
  href?: string
}

function isEmptyBadge(badge: NavItemProps['badge']): boolean {
  return badge === undefined || badge === null || badge === 0 || badge === '' || badge === false
}

/**
 * NavItem — a single item in the app's side nav. Matches Figma `Servd / Nav item` (159:6331): a 40px
 * row, `rounded-10`, 16px icon + 14px label, with the **neutral** active treatment (`bg-nav-item-active`,
 * the label going semibold but staying the primary text colour — not a brand tint). The trailing badge
 * is a light `badge-bg` pill with brand-coloured text (count) or a label/custom node ("New", "3", …).
 */
export function NavItem({
  icon,
  label,
  badge,
  state = 'default',
  collapsed = false,
  hasSubnav = false,
  as: Tag = 'button',
  href,
  className,
  ...rest
}: Readonly<NavItemProps>) {
  const isActive = state === 'active'

  const badgeNode = isEmptyBadge(badge)
    ? null
    : typeof badge === 'number' ? (
        <span className="flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-pill bg-badge-bg px-[8px] text-center text-[11px] font-semibold leading-[14px] tracking-[-0.04em] text-brand">
          {badge > 99 ? '99+' : badge}
        </span>
      ) : typeof badge === 'string' ? (
        <span className="flex shrink-0 items-center rounded-pill bg-badge-bg px-[8px] py-[2px] text-[11px] font-semibold leading-[14px] tracking-[-0.04em] text-brand">
          {badge}
        </span>
      ) : (
        <span className="shrink-0">{badge}</span>
      )

  const content = (
    <>
      <span className="flex size-[16px] shrink-0 items-center justify-center text-text" aria-hidden="true">
        {icon}
      </span>
      {!collapsed ? (
        <span
          className={cn(
            'flex-1 truncate text-left text-[14px] leading-[20px] tracking-[-0.004em] text-text',
            isActive ? 'font-semibold' : 'font-medium',
          )}
        >
          {label}
        </span>
      ) : null}
      {!collapsed ? badgeNode : null}
    </>
  )

  const sharedClass = cn(
    'flex h-[40px] w-full items-center gap-[12px] rounded-[10px] px-[10px] transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus',
    isActive ? 'bg-nav-item-active' : 'hover:bg-action-ghost-hover',
    // `group`/`relative` anchor the collapsed-rail hover tooltip (below) to this row.
    collapsed && 'group relative justify-center px-[10px]',
    hasSubnav && 'pr-[36px]',
    className,
  )

  // When collapsed the visible label is hidden, so the icon-only item would have no accessible name —
  // supply the label as `aria-label` (the native `title` is replaced by the styled tooltip below). A
  // caller-provided aria-label still wins.
  const collapsedNaming =
    collapsed
      ? { 'aria-label': (rest as { 'aria-label'?: string })['aria-label'] ?? label }
      : undefined

  // Collapsed rail: a styled tooltip of the label on hover/focus, so an icon-only rail is legible
  // without the slow/native `title`. CSS-only (no JS/portal) — a positioned pill to the right of the
  // 64px rail, revealed on `group-hover`/`group-focus-within`. `pointer-events-none` so it never eats
  // the hover. Uses the tooltip tokens (same as Chart's tooltip).
  const railTooltip = collapsed ? (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-[calc(100%+8px)] top-1/2 z-[70] -translate-y-1/2 whitespace-nowrap rounded-[8px] bg-tooltip-bg px-[10px] py-[6px] text-[12px] font-medium text-text-on-dark opacity-0 shadow-modal transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
    >
      {label}
    </span>
  ) : null

  if (Tag === 'a' && href) {
    return (
      <a href={href} className={sharedClass} aria-current={isActive ? 'page' : undefined} {...collapsedNaming} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {content}
        {railTooltip}
      </a>
    )
  }

  return (
    <button type="button" aria-pressed={isActive} className={sharedClass} {...collapsedNaming} {...(rest as HTMLAttributes<HTMLButtonElement>)}>
      {content}
      {railTooltip}
    </button>
  )
}
