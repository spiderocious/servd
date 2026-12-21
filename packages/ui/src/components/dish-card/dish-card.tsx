import { cn } from '@servd/core'
import { Clock, Utensils } from '../../icons'

export interface DishCardProps {
  name: string
  /** Pre-formatted price, e.g. "₦11,546.21". */
  price: string
  /** Pre-formatted struck-through original price (discounts). */
  originalPrice?: string
  /** Prep-time label, e.g. "Ready in 20 mins". Omit to hide. */
  prepTime?: string
  imageUrl?: string | null
  /** Greys the name and marks the dish unavailable (the sheet still opens to read it). */
  soldOut?: boolean
  onClick?: () => void
  className?: string
}

/**
 * DishCard — the storefront's grid dish tile (Figma 105:21995 / mobile 105:25891): a 227×180 image with a
 * hairline border and 6px corners (a fork-and-knife placeholder when there is no photo), then the dish
 * name in the display face and a `price • ⏱ ready in …` line. No card chrome — the image carries it.
 * Guest-only; the older `ItemCardGrid` (bordered card) stays for the owner app.
 */
export function DishCard({
  name,
  price,
  originalPrice,
  prepTime,
  imageUrl,
  soldOut = false,
  onClick,
  className,
}: Readonly<DishCardProps>) {
  return (
    <button type="button" onClick={onClick} className={cn('flex w-full cursor-pointer flex-col gap-3 text-left md:gap-4', className)}>
      <div className="relative aspect-[227/180] w-full overflow-hidden rounded-[6px] border border-border bg-page">
        {imageUrl ? (
          <img src={imageUrl} alt="" loading="lazy" className={cn('size-full object-cover', soldOut && 'opacity-50 grayscale')} />
        ) : (
          <span className="flex size-full items-center justify-center text-text-disabled">
            <Utensils size={32} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className={cn('font-display text-sm leading-4 tracking-normal md:text-xl md:leading-5', soldOut ? 'text-text-muted' : 'text-text')}>
          {name}
        </p>
        <div className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-xs leading-5 md:text-sm">
          <span className="font-bold text-text">{soldOut ? 'Sold out' : price}</span>
          {originalPrice && !soldOut ? <span className="text-text-muted line-through">{originalPrice}</span> : null}
          {prepTime && !soldOut ? (
            <>
              <span aria-hidden="true" className="font-display text-text">•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-text-disabled">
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
