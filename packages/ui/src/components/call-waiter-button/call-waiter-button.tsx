import { cn } from '@servd/core'
import { ServiceBell } from '../../icons'

export interface CallWaiterButtonProps {
  onClick?: () => void
  /** Override the label (e.g. "Finding a waiter…" while a call is live). */
  label?: string
  className?: string
}

/**
 * CallWaiterButton — the floating "Call waiter" pill (Figma 2036:1047): brand fill, the concierge bell,
 * "Call waiter" in semibold and a soft brand-tinted drop shadow. Used as the phone FAB; the desktop header
 * has its own outline variant.
 */
export function CallWaiterButton({ onClick, label = 'Call waiter', className }: Readonly<CallWaiterButtonProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill bg-brand px-5 text-sm font-semibold leading-5 text-text-on-dark shadow-[0_8px_24px_-4px_#1e3a8a66] transition-colors hover:bg-brand-hover',
        className,
      )}
    >
      <ServiceBell size={18} />
      {label}
    </button>
  )
}
