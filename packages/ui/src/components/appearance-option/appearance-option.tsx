import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface AppearanceOptionProps {
  /** Leading icon — a ReactNode, so a masked-URL icon or an `<img>` works as well as an `@icons` glyph. */
  icon?: ReactNode
  label: string
  description?: string
  selected?: boolean
  onClick?: () => void
  className?: string
}

/**
 * AppearanceOption — a selectable row for a radio-style option list: icon, label, description, and a
 * radio indicator. `role="radio"` + `aria-checked`. Ported from the old frontend
 * `ui/components/appearance-option.tsx`; same design + behavior, the `h-[60px]` geometry + `size-2.5`
 * inner dot kept exact. Two improvements retained from the (reverted) expansion: `icon` is a
 * `ReactNode` so a masked-URL icon passes straight in, and the radio indicator is the themeable token
 * dot rather than an image asset.
 *
 * Shared contract only. The guest menu-overlay sheet/popover variant (different radius/padding,
 * masked-URL icons) is deferred to the screen port per the user's cards-milestone decision (separate
 * components, not a shared expand) — Agent 2 builds it local to `customer/screen/parts/menu-overlays`.
 */
export function AppearanceOption({
  icon,
  label,
  description,
  selected = false,
  onClick,
  className,
}: Readonly<AppearanceOptionProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="radio"
      aria-checked={selected}
      className={cn(
        'flex h-[60px] w-full items-center gap-3 rounded-card border px-4 text-left transition-colors',
        selected ? 'border-brand bg-brand-muted' : 'border-border bg-panel hover:bg-page',
        className,
      )}
    >
      {icon ? <span className="shrink-0 text-text-muted">{icon}</span> : null}
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-medium leading-5 text-text">{label}</p>
        {description ? (
          <p className="truncate text-[13px] leading-[18px] text-text-muted">{description}</p>
        ) : null}
      </div>
      <div
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
          selected ? 'border-brand' : 'border-border-strong',
        )}
      >
        {selected ? <div className="size-2.5 rounded-full bg-brand" /> : null}
      </div>
    </button>
  )
}
