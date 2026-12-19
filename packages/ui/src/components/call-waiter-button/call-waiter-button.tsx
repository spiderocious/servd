import { cn } from '@servd/core'
import { Bell } from '@icons'

export interface CallWaiterButtonProps {
  onClick?: () => void
  className?: string
}

/**
 * CallWaiterButton — the guest's "Call waiter" pill (bell icon + brand fill + card shadow). Ported
 * from the old frontend `ui/components/call-waiter-button.tsx`; same design + behavior, Tailwind in v4
 * shorthand (`shadow-[var(--shadow-1)]` → `shadow-card`).
 */
export function CallWaiterButton({ onClick, className }: Readonly<CallWaiterButtonProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-11 items-center gap-2 rounded-pill bg-brand px-5 text-[15px] font-semibold leading-5 text-white shadow-card transition-colors hover:bg-brand-hover',
        className,
      )}
    >
      <Bell size={16} />
      Call waiter
    </button>
  )
}
