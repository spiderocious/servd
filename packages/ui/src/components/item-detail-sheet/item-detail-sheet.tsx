import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { X, ChevronDown, Minus, Plus } from '@icons'
import { Button } from '../../primitives/button/button'

export interface VariationGroup {
  label: string
  required?: boolean
}

export interface ItemDetailSheetProps {
  name: string
  price: string
  imageUrl?: string
  variations?: VariationGroup[]
  quantity: number
  onQuantityChange: (qty: number) => void
  onAddToCart?: () => void
  onClose?: () => void
  className?: string
  children?: ReactNode
}

/**
 * ItemDetailSheet — the guest menu-item bottom-sheet panel: a close button + `children` slot (category
 * pills), a 4:3 image (or a plate placeholder), name + price, optional variation-group rows, and a
 * quantity stepper beside an Add-to-cart button. Panel content only (host it in a `Drawer`). Ported
 * from the old frontend `ui/components/item-detail-sheet.tsx`; same design + behavior, Tailwind v4
 * shorthand, meemaw `<Show>` → conditional rendering, inline `font-family` style → `font-display`.
 */
export function ItemDetailSheet({
  name,
  price,
  imageUrl,
  variations = [],
  quantity,
  onQuantityChange,
  onAddToCart,
  onClose,
  className,
  children,
}: Readonly<ItemDetailSheetProps>) {
  return (
    <div className={cn('flex flex-col overflow-hidden rounded-t-drawer bg-panel', className)}>
      {/* Category pills / close row */}
      <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-4">
        <div className="flex items-center gap-2">{children}</div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-page text-text transition-colors hover:bg-border"
        >
          <X size={18} />
        </button>
      </div>

      {/* Item image */}
      <div className="mx-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card bg-page">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="h-full w-full object-cover" />
        ) : (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-text-disabled"
            aria-hidden="true"
          >
            <path d="M3 11h18M12 3v18M6.5 3C6.5 7 5 9 3 11M17.5 3C17.5 7 19 9 21 11" />
          </svg>
        )}
      </div>

      {/* Name & price */}
      <div className="px-4 pb-3 pt-4">
        <h2 className="font-display text-[20px] font-bold uppercase leading-6 tracking-wide text-text">
          {name}
        </h2>
        <p className="mt-1 text-[15px] leading-5 text-text">{price}</p>
      </div>

      {/* Variation groups */}
      {variations.length > 0 && (
        <div className="mx-4 mb-3 flex flex-col divide-y divide-border rounded-card border border-border">
          {variations.map((v) => (
            <button
              key={v.label}
              type="button"
              className="flex items-center justify-between px-4 py-3 text-left transition-colors hover:bg-page"
            >
              <div>
                <p className="text-[15px] font-medium leading-5 text-text">{v.label}</p>
                {v.required !== undefined && (
                  <p className="text-[13px] leading-[18px] text-text-muted">
                    {v.required ? 'Required' : 'Optional'}
                  </p>
                )}
              </div>
              <ChevronDown size={18} className="text-text-muted" />
            </button>
          ))}
        </div>
      )}

      {/* Quantity + CTA */}
      <div className="flex items-center gap-3 px-4 pb-6 pt-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            aria-label="Decrease"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text transition-colors hover:bg-page"
          >
            <Minus size={16} />
          </button>
          <span className="w-5 text-center text-[16px] font-semibold leading-6 text-text">{quantity}</span>
          <button
            type="button"
            onClick={() => onQuantityChange(quantity + 1)}
            aria-label="Increase"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover"
          >
            <Plus size={16} />
          </button>
        </div>
        <Button variant="secondary" className="flex-1" onClick={onAddToCart}>
          Add to cart
        </Button>
      </div>
    </div>
  )
}
