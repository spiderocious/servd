import { cn } from '@servd/core'
import { Clock } from '../../icons'

export interface MenuTab {
  id: string
  name: string
}

export interface MenuTabsProps {
  menus: MenuTab[]
  activeId: string
  onSelect: (id: string) => void
  /** When the ACTIVE menu is served, e.g. "Mon to Fri · 11am to 4pm". Omit for an always-on menu. */
  hint?: string
  className?: string
}

/**
 * MenuTabs — the guest's menu switcher (several menus can be live on one table at the same time, e.g.
 * Lunch, Drinks, Desserts). Display-face tabs with a brand underline on the active one, a swipeable strip
 * on phone, and a small line saying when the active menu is served. Renders nothing when there is only one
 * menu and no schedule to mention. Guest-only.
 */
export function MenuTabs({ menus, activeId, onSelect, hint, className }: Readonly<MenuTabsProps>) {
  if (menus.length < 2 && !hint) return null
  return (
    <div className={cn('mx-auto w-full max-w-[1200px] px-3 md:px-6 xl:px-0', className)}>
      {menus.length > 1 ? (
        <div role="tablist" aria-label="Menus" className="scrollbar-none flex gap-5 overflow-x-auto border-b border-border">
          {menus.map((m) => {
            const active = m.id === activeId
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelect(m.id)}
                className={cn(
                  '-mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 py-3 font-display text-base leading-5 transition-colors md:text-lg',
                  active ? 'border-brand text-text' : 'border-transparent text-text-muted hover:text-text',
                )}
              >
                {m.name}
              </button>
            )
          })}
        </div>
      ) : null}
      {hint ? (
        <p className="flex items-center gap-1.5 py-2 text-xs leading-4 text-text-muted md:text-sm">
          <Clock size={14} aria-hidden="true" />
          Served {hint}
        </p>
      ) : null}
    </div>
  )
}
