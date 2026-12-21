import { cn } from '@servd/core'
import { ServiceBell } from '../../icons'

export interface CallUpdatePillProps {
  /** e.g. "Tunde is on the way · 01:24". */
  label: string
  /** Reopens the status card. */
  onClick: () => void
  className?: string
}

/**
 * CallUpdatePill — the floating update shown when the guest closes the waiter-call card while the call is
 * still live (Figma 2036:3457): a brand pill with the bell and the current status + countdown. Tapping it
 * reopens the card. Fixed to the bottom centre (above the checkout pill if there is one).
 */
export function CallUpdatePill({ label, onClick, className }: Readonly<CallUpdatePillProps>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'fixed bottom-6 left-1/2 z-40 inline-flex h-11 -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill bg-brand px-5 text-sm font-semibold leading-5 text-text-on-dark shadow-[0_8px_24px_-4px_#1e3a8a66] hover:bg-brand-hover',
        className,
      )}
    >
      <ServiceBell size={18} />
      {label}
    </button>
  )
}
