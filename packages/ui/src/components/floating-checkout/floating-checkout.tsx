import { cn } from '@servd/core'
import { Eye, Pencil } from '../../icons'

export interface FloatingCheckoutProps {
  /** Items in the basket. */
  count: number
  onView: () => void
  onEdit: () => void
  onCheckout: () => void
  className?: string
}

const btn = 'inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pill px-3 text-sm font-medium leading-[21.6px] text-text-on-dark'

/**
 * FloatingCheckout — the dark pill that floats at the bottom while the basket has items (Figma
 * 105:23024 desktop / 105:26120 phone): "{n} orders added", then View orders · Edit · a white Checkout.
 * On phone View/Edit collapse to icon buttons. Fixed to the bottom centre (480px wide on desktop, inset
 * 16px on phone). Separate from the older `CartBar`.
 */
export function FloatingCheckout({ count, onView, onEdit, onCheckout, className }: Readonly<FloatingCheckoutProps>) {
  return (
    <div
      className={cn(
        'fixed inset-x-4 bottom-4 z-40 flex h-12 items-center justify-between rounded-full bg-tooltip-bg py-2 pl-4 pr-2 shadow-[0_0_1px_#1e1f214f,0_8px_12px_#1e1f2126] md:inset-x-auto md:bottom-6 md:left-1/2 md:w-[480px] md:-translate-x-1/2',
        className,
      )}
    >
      <p className="text-sm font-semibold leading-[21.6px] tracking-[-0.09px] text-text-on-dark">
        {count} {count === 1 ? 'order' : 'orders'} added
      </p>
      <div className="flex items-center gap-1">
        <button type="button" onClick={onView} aria-label="View orders" className={cn(btn, 'bg-white/10 hover:bg-white/20')}>
          <Eye size={16} aria-hidden="true" className="md:hidden" />
          <span className="max-md:hidden">View orders</span>
        </button>
        <button type="button" onClick={onEdit} aria-label="Edit basket" className={cn(btn, 'bg-white/10 hover:bg-white/20')}>
          <Pencil size={16} aria-hidden="true" />
          <span className="max-md:hidden">Edit</span>
        </button>
        <button type="button" onClick={onCheckout} className={cn(btn, 'bg-text-on-dark !text-tooltip-bg hover:opacity-90')}>
          Checkout
        </button>
      </div>
    </div>
  )
}
