import { cn } from '@servd/core'
import type { MouseEvent, ReactNode } from 'react'

export interface BottomNavItem {
  /** Stable key. */
  key: string
  /** Short label under the icon. */
  label: string
  /** The glyph (an `@icons` element). */
  icon: ReactNode
  /** Whether this item is the current destination. */
  active?: boolean
  /** A destructive count badge on the icon (e.g. incoming orders). Omit/0 to hide. */
  badge?: number
  /**
   * How the item navigates. Provide `href` to render an anchor (so middle-click / open-in-new-tab work)
   * — pair it with `onClick` calling `e.preventDefault()` + the app's router to keep SPA navigation,
   * exactly as `NavItem` does. OR give `onClick` alone for an action tab (e.g. a "More" tab that routes
   * or opens a sheet). An item with neither is inert.
   */
  href?: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
}

export interface BottomNavProps {
  items: BottomNavItem[]
  /** aria-label for the nav landmark. Default "Primary". */
  label?: string
  className?: string
}

/**
 * BottomNav — the phone bottom tab bar: icon + label per tab, an active tab in brand, an optional
 * destructive count badge, and a safe-area inset so it clears the home indicator on notched phones.
 * The owner console uses it on mobile (Home · Orders · Menus · Tables · More, where "More" is an
 * action tab that opens an overflow sheet); the waiter app has its own `WaiterTabBar`. Each item is an
 * anchor (`href`) so routing + open-in-new-tab work, or a button (`onClick`) for action tabs.
 *
 * This is the generalized `BottomNav` the `WaiterTabBar` note anticipated ("promote to a generic
 * BottomNav only if a 2nd app grows a bottom bar") — the owner console is that second app.
 */
export function BottomNav({ items, label = 'Primary', className }: Readonly<BottomNavProps>) {
  return (
    <nav
      aria-label={label}
      className={cn(
        'flex h-[60px] items-stretch border-t border-border bg-panel px-2',
        'pb-[env(safe-area-inset-bottom)]',
        className,
      )}
    >
      {items.map((item) => {
        const inner = (
          <>
            <span
              className={cn('relative flex items-center justify-center', item.active ? 'text-brand' : 'text-text-muted')}
              aria-hidden="true"
            >
              {item.icon}
              {item.badge !== undefined && item.badge > 0 ? (
                <span className="absolute -top-1.5 -right-2 h-4 min-w-[16px] rounded-pill bg-destructive px-1 text-center text-[10px] font-semibold leading-4 text-white">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              ) : null}
            </span>
            <span
              className={cn('text-[11px] leading-[14px]', item.active ? 'font-semibold text-brand' : 'font-normal text-text-muted')}
            >
              {item.label}
            </span>
          </>
        )
        const classes =
          'relative flex flex-1 flex-col items-center justify-center gap-0.5 pt-2 pb-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus'

        if (item.href) {
          return (
            <a
              key={item.key}
              href={item.href}
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={classes}
            >
              {inner}
            </a>
          )
        }
        return (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            aria-current={item.active ? 'page' : undefined}
            className={classes}
          >
            {inner}
          </button>
        )
      })}
    </nav>
  )
}
