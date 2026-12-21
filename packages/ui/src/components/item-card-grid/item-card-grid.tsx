import { cn } from '@servd/core'

export interface ItemCardGridProps {
  name: string
  /** Pre-formatted price string. */
  price: string
  /** Pre-formatted original (struck-through) price, when discounted. */
  originalPrice?: string
  /** Shows a "{n} variations" chip on the image when > 0. */
  variationCount?: number
  imageUrl?: string
  onClick?: () => void
  className?: string
}

/**
 * ItemCardGrid — a square menu-item card for a grid: image (or a fork/plate placeholder), an optional
 * variations chip, then name + price (with an optional struck-through original). Ported from the old
 * frontend `ui/components/item-card-grid.tsx`; same design + behavior, including the exact inline SVG
 * placeholder and `aspect-square` image. Token colors → shorthands.
 */
export function ItemCardGrid({
  name,
  price,
  originalPrice,
  variationCount,
  imageUrl,
  onClick,
  className,
}: Readonly<ItemCardGridProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-col overflow-hidden rounded-card border border-border bg-panel text-left',
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-page">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-disabled">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 11h18M12 3v18M6.5 3C6.5 7 5 9 3 11M17.5 3C17.5 7 19 9 21 11" />
            </svg>
          </div>
        )}

        {variationCount !== undefined && variationCount > 0 ? (
          <span className="absolute right-2 top-2 inline-flex h-5 items-center rounded-md border border-border bg-panel px-1.5 text-[11px] font-medium text-text-muted">
            {variationCount} variations
          </span>
        ) : null}
      </div>

      <div className="p-3">
        {/* The guest storefront uses the branded display face (Staatliches) for item names — Figma
            6:14945 (`font-['Staatliches']` 16px). Matches ItemCardPopular's title treatment. */}
        <p className="truncate font-display text-[16px] uppercase leading-5 tracking-wide text-text">{name}</p>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="text-sm font-semibold leading-5 text-text">{price}</span>
          {originalPrice ? (
            <span className="text-[13px] leading-[18px] text-text-muted line-through">{originalPrice}</span>
          ) : null}
        </div>
      </div>
    </button>
  )
}
