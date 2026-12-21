import { cn } from '@servd/core'
import { Clock, Utensils } from '../../icons'

export interface PopularDishCardProps {
  name: string
  /** Pre-formatted price, e.g. "₦7,500.00". */
  price: string
  /** Prep-time label, e.g. "20 minutes". Omit to hide. */
  prepTime?: string
  imageUrl?: string | null
  soldOut?: boolean
  onClick?: () => void
  className?: string
}

/**
 * PopularDishCard — the large "Popular" tile (Figma 105:21949 desktop / 105:25796 phone): a rounded-16
 * photo (≈389×234 on desktop, a 212px-wide swipe card on phone), the dish name in the display face and a
 * `price • ⏱ time` line. Guest-only; replaces the bordered `ItemCardPopular` on the storefront.
 */
export function PopularDishCard({
  name,
  price,
  prepTime,
  imageUrl,
  soldOut = false,
  onClick,
  className,
}: Readonly<PopularDishCardProps>) {
  return (
    <button type="button" onClick={onClick} className={cn('flex w-full cursor-pointer flex-col gap-2 text-left', className)}>
      <div className="relative aspect-[389/234] w-full overflow-hidden rounded-2xl bg-panel max-md:aspect-[212/234]">
        {imageUrl ? (
          <img src={imageUrl} alt="" loading="lazy" className={cn('size-full object-cover', soldOut && 'opacity-50 grayscale')} />
        ) : (
          <span className="flex size-full items-center justify-center bg-page text-text-disabled">
            <Utensils size={40} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className={cn('font-display text-xl leading-6 tracking-tight', soldOut ? 'text-text-muted' : 'text-text')}>{name}</p>
        <div className="flex min-w-0 items-center gap-1 text-sm leading-5">
          <span className="font-semibold text-text">{soldOut ? 'Sold out' : price}</span>
          {prepTime && !soldOut ? (
            <>
              <span aria-hidden="true" className="font-display text-base text-text">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-text-muted">
                <Clock size={16} aria-hidden="true" />
                {prepTime}
              </span>
            </>
          ) : null}
        </div>
      </div>
    </button>
  )
}
