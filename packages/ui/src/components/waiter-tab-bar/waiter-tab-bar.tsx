import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface WaiterTabItem {
  id: string
  label: string
  icon: ReactNode
  badge?: number
}

export interface WaiterTabBarProps {
  tabs: WaiterTabItem[]
  activeTab: string
  onTabChange: (id: string) => void
  className?: string
}

/**
 * WaiterTabBar — the bottom tab bar for the waiter app: icon + label per tab, a destructive count
 * badge, and the active tab in brand. Ported from the old frontend `ui/components/waiter-tab-bar.tsx`;
 * same design + behavior, Tailwind in v4 shorthand (`action-destructive` → `destructive`); the
 * `h-[60px]`, badge `-top-1.5 -right-2 min-w-[16px]` geometry kept exact.
 *
 * This **is** the `BottomNav` gap from the extraction (RFC #6 #6) — waiter is the sole consumer, so it
 * is not generalized into a separate `BottomNav`. The `h-[60px]` + `flex-1` items already give ≥44px
 * tap targets; the only gap-contract addition is the **safe-area inset** below (notched phones) so the
 * bar clears the home indicator. Promote to a generic `BottomNav` only if a 2nd app (guest/customer)
 * grows a bottom bar — a deliberate future call, not a speculative generalization.
 */
export function WaiterTabBar({
  tabs,
  activeTab,
  onTabChange,
  className,
}: Readonly<WaiterTabBarProps>) {
  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        'flex h-[60px] items-stretch border-t border-border bg-panel px-2',
        // Safe-area inset for notched phones — the bar extends below the 60px content into the
        // home-indicator area so nothing is occluded. (RFC #6 #6 BottomNav contract.)
        'pb-[env(safe-area-inset-bottom)]',
        className,
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'relative flex flex-1 flex-col items-center justify-center gap-0.5 pt-2 pb-1.5 transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus',
            )}
          >
            <span
              className={cn(
                'relative flex items-center justify-center',
                isActive ? 'text-brand' : 'text-text-muted',
              )}
              aria-hidden="true"
            >
              {tab.icon}
              {tab.badge !== undefined && tab.badge > 0 ? (
                <span className="absolute -top-1.5 -right-2 h-4 min-w-[16px] rounded-pill bg-destructive px-1 text-center text-[10px] font-semibold leading-4 text-white">
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              ) : null}
            </span>
            <span
              className={cn(
                'text-[11px] leading-[14px]',
                isActive ? 'font-semibold text-brand' : 'font-normal text-text-muted',
              )}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
