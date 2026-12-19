import { cn } from '@servd/core'
import { Eye, Pencil } from '@icons'

export interface CartBarProps {
  orderCount: number
  onView?: () => void
  onEdit?: () => void
  onCheckout?: () => void
  className?: string
}

/**
 * CartBar — the floating guest cart bar fixed to the bottom of the screen: an order count, view / edit
 * icon buttons, and a white Checkout pill. Ported from the old frontend `ui/components/cart-bar.tsx`;
 * same design + behavior, Tailwind in v4 shorthand (`shadow-[var(--shadow-2)]` → `shadow-modal`).
 *
 * The dark pill fill `bg-[#1c1c1e]` is a bespoke design constant (an intentionally dark floating bar
 * in both themes — not a token), kept exact; the Checkout button is white with brand text.
 */
export function CartBar({ orderCount, onView, onEdit, onCheckout, className }: Readonly<CartBarProps>) {
  return (
    <div
      className={cn(
        'fixed inset-x-4 bottom-4 z-50 flex h-14 items-center gap-3 rounded-pill bg-[#1c1c1e] px-4 shadow-modal',
        className,
      )}
    >
      <span className="flex-1 text-[15px] font-medium leading-5 text-white">
        {orderCount} {orderCount === 1 ? 'order' : 'orders'}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onView}
          aria-label="View cart"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <Eye size={18} />
        </button>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit cart"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <Pencil size={18} />
        </button>
      </div>

      <button
        type="button"
        onClick={onCheckout}
        className="inline-flex h-10 items-center rounded-pill bg-white px-5 text-sm font-semibold text-brand transition-opacity hover:opacity-90"
      >
        Checkout
      </button>
    </div>
  )
}
