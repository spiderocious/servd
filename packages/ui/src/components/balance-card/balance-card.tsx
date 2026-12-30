import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@servd/core'

export interface BalanceCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Small caption, e.g. "Available to withdraw". */
  label: string
  /** The big figure, already formatted. */
  value: string
  /** A line under the figure, e.g. "Ready to send to your bank". */
  hint?: string
  /** A call to action rendered under the hint (use an on-dark Button, e.g. `variant="secondary"`). */
  action?: ReactNode
}

/**
 * BalanceCard — the solid brand-blue hero tile of the Finance Payouts page ("Available to withdraw ₦1,284,650 ·
 * Ready to send to your bank · [Request payout]"). A separate component from `StatCard` (not a boolean on it):
 * it is the one tile that carries an action. White-on-brand text; the action slot takes any node.
 */
export function BalanceCard({ label, value, hint, action, className, ...rest }: Readonly<BalanceCardProps>) {
  return (
    <div
      className={cn('flex flex-col gap-[6px] rounded-card bg-brand px-[24px] pt-[20px] pb-[22px] text-text-on-dark', className)}
      {...rest}
    >
      <p className="text-[15px] leading-[22px] opacity-90">{label}</p>
      <p className="text-[30px] leading-[38px] font-medium tracking-[-0.6px]">{value}</p>
      {hint ? <p className="text-[13px] leading-[18px] opacity-80">{hint}</p> : null}
      {/* The action sits on the brand fill, so a Button inside is restyled to the white-pill-on-blue look. */}
      {action ? (
        <div className="pt-[10px] [&_button]:border-transparent [&_button]:bg-panel [&_button]:text-brand [&_button]:hover:bg-page">{action}</div>
      ) : null}
    </div>
  )
}
