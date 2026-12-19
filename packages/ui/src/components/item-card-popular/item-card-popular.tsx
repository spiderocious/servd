import { cn } from '@servd/core'
import { Clock } from '@icons'

export interface ItemCardPopularProps {
  name: string
  /** Pre-formatted price string. */
  price: string
  /** Prep-time label, e.g. "15 min". */
  prepTime?: string
  imageUrl?: string
  onClick?: () => void
  className?: string
}

/**
 * ItemCardPopular — the wider "popular item" card: a 4:3 image (or a fork/plate placeholder) with a
 * display-font, uppercase name and a price · prep-time line. Ported from the old frontend
 * `ui/components/item-card-popular.tsx`; same design + behavior, including the exact inline SVG
 * placeholder, `aspect-[4/3]`, and the `font-display` uppercase title. Token colors → shorthands.
 */
export function ItemCardPopular({
  name,
  price,
  prepTime,
  imageUrl,
  onClick,
  className,
}: Readonly<ItemCardPopularProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full flex-col overflow-hidden rounded-card border border-border bg-panel text-left',
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-page">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-border">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 11h18M12 3v18M6.5 3C6.5 7 5 9 3 11M17.5 3C17.5 7 19 9 21 11" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-3">
        <p className="font-display text-[18px] font-bold uppercase leading-[22px] tracking-wide text-text">
          {name}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm leading-5 text-text">{price}</span>
          {prepTime ? (
            <>
              <span className="text-border">·</span>
              <span className="flex items-center gap-1 text-[13px] text-text-muted">
                <Clock size={13} />
                {prepTime}
              </span>
            </>
          ) : null}
        </div>
      </div>
    </button>
  )
}
