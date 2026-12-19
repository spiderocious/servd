import { cn } from '@servd/core'

export interface CategoryPillProps {
  label: string
  active?: boolean
  onClick?: () => void
  className?: string
}

export interface CategoryPillRowProps {
  /** The category labels, in order. */
  categories: string[]
  /** The active category (matched against `categories` by value). */
  active: string
  onSelect: (category: string) => void
  className?: string
}

function CategoryPillRoot({
  label,
  active = false,
  onClick,
  className,
}: Readonly<CategoryPillProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-[34px] items-center whitespace-nowrap rounded-pill px-4 text-sm font-medium leading-5 transition-colors',
        active
          ? 'bg-brand text-white'
          : 'border border-border bg-panel text-text hover:bg-page',
        className,
      )}
    >
      {label}
    </button>
  )
}

/** A horizontal, scrollable row of pills with single-select. */
function Row({ categories, active, onSelect, className }: Readonly<CategoryPillRowProps>) {
  return (
    <div className={cn('flex gap-2 overflow-x-auto scrollbar-none pb-0.5', className)}>
      {categories.map((cat) => (
        <CategoryPillRoot
          key={cat}
          label={cat}
          active={cat === active}
          onClick={() => onSelect(cat)}
        />
      ))}
    </div>
  )
}

/**
 * CategoryPill — a selectable category chip, plus `CategoryPill.Row` for a scrollable single-select
 * row of them. Ported from the old frontend `ui/components/category-pill.tsx` (which exported
 * `CategoryPill` + `CategoryPillRow`); same design + behavior, namespaced as a compound here per the
 * approved plan. `h-[34px]` geometry kept exact; `scrollbar-none` now a real utility (theme.css).
 */
export const CategoryPill = Object.assign(CategoryPillRoot, { Row })
