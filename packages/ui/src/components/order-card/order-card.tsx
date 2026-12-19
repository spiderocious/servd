import { cn } from '@servd/core'
import { Clock, AlertCircle, Play, Check, Utensils } from '@icons'
import type { HTMLAttributes } from 'react'

export type OrderStatus = 'incoming' | 'preparing' | 'ready' | 'served' | 'over_time'
export type PaymentStatus = 'unpaid' | 'paid'

export interface OrderItem {
  quantity: number
  name: string
  options?: string
  note?: string
  price?: string
}

export interface OrderCardProps extends HTMLAttributes<HTMLDivElement> {
  tableNumber: number | string
  orderId: string
  placedTime: string
  meta?: string
  total: string
  paymentStatus?: PaymentStatus
  status: OrderStatus
  items?: OrderItem[]
  kitchenNote?: string
  timerLabel?: string
  size?: 'default' | 'compact'
  onPrimaryAction?: () => void
  onSecondaryAction?: () => void
  primaryActionLabel?: string
  secondaryActionLabel?: string
}

// Status-badge colors are bespoke design constants (no exact token equivalent — close to, but not,
// the warning/negative/positive status tokens). Kept as explicit hexes to stay pixel-identical to the
// old frontend; this is the one spot OrderCard does not theme in dark (flagged — see context doc).
const statusConfig: Record<OrderStatus, { label: string; bg: string; fg: string }> = {
  incoming: { label: 'New order', bg: '#dce6fb', fg: '#1e3a8a' },
  preparing: { label: 'On time', bg: '#fff4d6', fg: '#9a5f00' },
  over_time: { label: 'Passed', bg: '#fde8e8', fg: '#c4282d' },
  ready: { label: 'Ready to serve', bg: '#d7f4e1', fg: '#157f3d' },
  served: { label: 'Served', bg: '#efefed', fg: '#6b6b6b' },
}

const defaultPrimaryLabel: Record<OrderStatus, string> = {
  incoming: 'Start preparing',
  preparing: 'Mark as ready',
  over_time: 'Mark as ready',
  ready: 'Mark as served',
  served: '',
}

const defaultSecondaryLabel: Record<OrderStatus, string> = {
  incoming: 'View order',
  preparing: 'Add 5 mins',
  over_time: 'Add 5 mins',
  ready: 'View order',
  served: '',
}

/**
 * OrderCard — a full order card for the owner / front-of-house order view: a header (table tile,
 * order id + Paid badge, placed/meta, total, status badge or timer), an indented item list with a
 * kitchen note, an over-time warning, and primary / secondary action buttons whose labels default by
 * status. Ported from the old frontend `ui/components/order-card.tsx`; same design + behavior, exact
 * geometry (`px-[28px] py-[24px]`, 52×52 tile, `pl-[68px]` indent). Token-valued hexes → shorthands
 * (table tile → `bg-badge-bg`, qty chip → `bg-kbd-bg`, Paid → `bg-paid-bg`, kitchen note → `bg-page`);
 * the status-badge palette stays exact (see note above).
 *
 * Single component (not a compound): the DS screen and the owner-orders screen both use it whole.
 * A richer local OrderCard in `owner/screen/owner-orders-screen.tsx` (OrderView + cash/void actions,
 * paused-N-over pills) is FLAGGED for the user, not folded here.
 */
export function OrderCard({
  tableNumber,
  orderId,
  placedTime,
  meta,
  total,
  paymentStatus = 'unpaid',
  status,
  items = [],
  kitchenNote,
  timerLabel,
  size = 'default',
  onPrimaryAction,
  onSecondaryAction,
  primaryActionLabel,
  secondaryActionLabel,
  className,
  ...rest
}: Readonly<OrderCardProps>) {
  const sc = statusConfig[status]
  const isOverTime = status === 'over_time'
  const isServed = status === 'served'

  return (
    <div
      className={cn(
        'flex flex-col gap-[18px] overflow-hidden rounded-[12px] border bg-panel px-[28px] py-[24px]',
        isOverTime ? 'border-negative' : 'border-border',
        className,
      )}
      {...rest}
    >
      <div className="flex items-start gap-[16px]">
        <div
          className="flex h-[52px] w-[52px] shrink-0 flex-col items-center justify-center rounded-[12px] bg-badge-bg"
          aria-hidden="true"
        >
          <span className="text-[10px] font-semibold uppercase leading-[13px] tracking-[-0.04px] text-brand">
            TABLE
          </span>
          <span className="text-[16px] font-medium leading-[20px] tracking-[-0.096px] text-brand">
            {tableNumber}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
          <div className="flex flex-wrap items-baseline gap-x-[10px] gap-y-[4px]">
            <span className="text-[16px] font-medium leading-[22px] text-text">Table {tableNumber}</span>
            <span className="text-sm font-normal leading-5 text-text-muted">{orderId}</span>
            {paymentStatus === 'paid' ? (
              <span className="inline-flex items-center rounded-[99px] bg-paid-bg px-[8px] py-[2px] text-[11px] font-semibold leading-4 text-paid-fg">
                Paid
              </span>
            ) : null}
          </div>
          <span className="text-sm font-normal leading-5 text-text-muted">
            {placedTime}
            {meta ? ` · ${meta}` : ''}
          </span>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-[6px]">
          <span className="text-[16px] font-medium leading-[22px] text-text">{total}</span>
          {timerLabel ? (
            <div
              className={cn(
                'flex items-center gap-[4px] rounded-pill px-[8px] py-[3px] text-[11px] font-semibold leading-4',
                isOverTime ? 'bg-negative-bg text-negative' : 'bg-warning-bg text-warning',
              )}
            >
              <Clock size={10} aria-hidden="true" />
              {timerLabel}
            </div>
          ) : (
            <span
              className="inline-flex items-center rounded-[99px] px-[10px] py-[4px] text-[11px] font-semibold leading-4"
              style={{ backgroundColor: sc.bg, color: sc.fg }}
            >
              {sc.label}
            </span>
          )}
        </div>
      </div>

      {(items.length > 0 || kitchenNote) && size !== 'compact' ? (
        <div className="flex flex-col gap-[12px] border-t border-border pt-[18px] pl-[68px]">
          {items.map((item, i) => (
            <div key={i} className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-[14px]">
                <span className="inline-flex shrink-0 items-center rounded-[6px] bg-kbd-bg px-[8px] py-[2px] text-sm font-semibold leading-5 tracking-[-0.056px] text-text">
                  {item.quantity}×
                </span>
                <div className="flex min-w-0 flex-col gap-[2px]">
                  <span className="text-[15px] font-normal leading-5 tracking-[-0.06px] text-text">
                    {item.name}
                  </span>
                  {item.options ? (
                    <span className="text-[13px] font-normal leading-[18px] tracking-[-0.026px] text-text-muted">
                      {item.options}
                    </span>
                  ) : null}
                  {item.note ? (
                    <span className="text-[13px] font-normal leading-[18px] tracking-[-0.026px] text-text-muted">
                      {item.note}
                    </span>
                  ) : null}
                </div>
              </div>
              {item.price ? (
                <span className="shrink-0 whitespace-nowrap text-sm font-normal leading-5 tracking-[-0.056px] text-text">
                  {item.price}
                </span>
              ) : null}
            </div>
          ))}

          {kitchenNote ? (
            <div className="flex items-start gap-[10px] rounded-[8px] bg-page px-[12px] py-[10px]">
              <Utensils size={16} className="mt-0.5 shrink-0 text-text-muted" aria-hidden="true" />
              <p className="text-[13px] font-normal leading-[18px] tracking-[-0.026px] text-text">
                {kitchenNote}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {isOverTime ? (
        <div className="flex items-start gap-2 rounded-lg bg-negative-bg px-3 py-2.5">
          <AlertCircle size={14} className="mt-0.5 shrink-0 text-negative" aria-hidden="true" />
          <div>
            <p className="text-[13px] font-semibold leading-[18px] text-negative">
              This order has passed its 20 min prep time
            </p>
            <p className="text-[13px] leading-[18px] text-negative">
              The timer is paused. Add more time, or mark it ready if it&apos;s done.
            </p>
          </div>
        </div>
      ) : null}

      {!isServed && (onPrimaryAction ?? onSecondaryAction) ? (
        <div className="flex gap-[10px] pl-[68px]">
          {onPrimaryAction ? (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="inline-flex items-center justify-center gap-[6px] rounded-pill bg-brand px-[18px] py-[10px] text-[13px] font-semibold leading-5 text-white transition-opacity hover:opacity-90"
            >
              {status === 'incoming' ? <Play size={12} aria-hidden="true" /> : <Check size={13} aria-hidden="true" />}
              {primaryActionLabel ?? defaultPrimaryLabel[status]}
            </button>
          ) : null}
          {onSecondaryAction ? (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex items-center justify-center gap-[6px] rounded-pill border border-border px-[18px] py-[10px] text-[13px] font-medium leading-5 text-text transition-colors hover:bg-page"
            >
              {secondaryActionLabel ?? defaultSecondaryLabel[status]}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
