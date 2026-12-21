import { cn } from '@servd/core'
import { Clock, AlertTriangle, Check } from '@icons'
import type { HTMLAttributes, ReactNode } from 'react'

export interface TicketItem {
  quantity: number
  name: string
  note?: string | null
  done?: boolean
  /** How long ago this line was marked done (e.g. "2m ago"), shown next to its name once done. */
  doneLabel?: string | null
}

export type TicketStatus = 'new' | 'preparing' | 'ready'

export interface KitchenTicketProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The seat label, rendered verbatim as the ticket title — e.g. "Table 14", "Bar 1", "VIP 1",
   * "Counter". Pass the full label (the kitchen board shows mixed seat types), not a bare number.
   */
  tableNumber: number | string
  orderId: string
  location?: string
  serverName?: string
  timerLabel?: string
  late?: boolean
  items: TicketItem[]
  allergyNote?: string
  status?: TicketStatus
  onToggleItem?: (index: number) => void
  onAction?: () => void
  actionLabel?: string
  actionDisabled?: boolean
  /** Extra content rendered between the item list and the action button (e.g. a station picker). */
  footerSlot?: ReactNode
}

const statusActionMap: Record<TicketStatus, string> = {
  new: 'Start cooking',
  preparing: 'Mark ready',
  ready: 'Waiting for pickup',
}

interface Tone {
  accent: string
  border: string
  badgeBg: string
  badgeFg: string
  icon: ReactNode
}

function accentAndTimerClasses(status: TicketStatus, late: boolean): Tone {
  if (status === 'ready') {
    return { accent: 'bg-positive-solid', border: 'border border-border', badgeBg: 'bg-positive-bg', badgeFg: 'text-positive', icon: <Check size={14} aria-hidden="true" /> }
  }
  if (late) {
    return { accent: 'bg-negative-solid', border: 'border-[1.5px] border-negative-border', badgeBg: 'bg-negative-bg', badgeFg: 'text-negative', icon: <AlertTriangle size={14} aria-hidden="true" /> }
  }
  if (status === 'preparing') {
    return { accent: 'bg-warning-solid', border: 'border border-border', badgeBg: 'bg-warning-bg', badgeFg: 'text-warning', icon: <Clock size={14} aria-hidden="true" /> }
  }
  return { accent: 'bg-brand', border: 'border border-border', badgeBg: 'bg-brand-muted', badgeFg: 'text-brand', icon: <Clock size={14} aria-hidden="true" /> }
}

/**
 * KitchenTicket — a kitchen order ticket: a status accent bar, header (table / order / server), a
 * checklist of items (toggle to mark done, with strikethrough + done label), an allergy note, an
 * optional `footerSlot` (e.g. a station picker), and a status-driven action button. Ported 1:1 from
 * the old frontend `ui/components/kitchen-ticket.tsx`; same design + behavior, Tailwind in v4
 * shorthand (token-arbitraries → shorthands), the exact geometry preserved (`rounded-[14px]`, the
 * 4px accent bar, `size-5 rounded-[6px]` checkboxes, `rounded-[10px]` action).
 *
 * Single component (not a compound): the live kitchen screens use it whole with props, never a
 * header/row/cell sub-family.
 */
export function KitchenTicket({
  tableNumber,
  orderId,
  location,
  serverName,
  timerLabel,
  late = false,
  items,
  allergyNote,
  status = 'new',
  onToggleItem,
  onAction,
  actionLabel,
  actionDisabled = false,
  footerSlot,
  className,
  ...rest
}: Readonly<KitchenTicketProps>) {
  const tone = accentAndTimerClasses(status, late)
  const isReady = status === 'ready'

  return (
    <div className={cn('flex flex-col overflow-hidden rounded-[14px] bg-panel', tone.border, className)} {...rest}>
      <div className={cn('h-[4px] w-full shrink-0', tone.accent)} aria-hidden="true" />

      <div className="flex flex-col gap-3 px-4 pt-[14px] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-[18px] font-semibold leading-6 text-text">{tableNumber}</span>
            <span className="truncate text-[12px] leading-4 text-text-muted">
              {orderId}
              {location && ` · ${location}`}
              {serverName && ` · ${serverName}`}
            </span>
          </div>

          {timerLabel ? (
            <div className={cn('flex shrink-0 items-center gap-[5px] rounded-pill px-2.5 py-[5px]', tone.badgeBg, tone.badgeFg)}>
              {tone.icon}
              <span className="whitespace-nowrap text-[13px] font-semibold leading-[18px] tabular-nums">
                {timerLabel}
              </span>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-2.5">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <button
                type="button"
                disabled={!onToggleItem}
                onClick={() => onToggleItem?.(i)}
                aria-pressed={!!item.done}
                aria-label={`Mark ${item.name} ${item.done ? 'not done' : 'done'}`}
                className={cn(
                  'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] transition-colors',
                  item.done ? 'bg-positive-solid' : 'border-[1.5px] border-border bg-panel',
                  onToggleItem && 'cursor-pointer',
                )}
              >
                {item.done ? <Check size={14} className="text-white" aria-hidden="true" /> : null}
              </button>
              <span className="shrink-0 text-[15px] font-semibold leading-5 text-text">{item.quantity}×</span>
              <div className="flex min-w-0 flex-col gap-px">
                <span
                  className={cn(
                    'text-[15px] font-medium leading-5',
                    item.done ? 'text-text-muted line-through' : 'text-text',
                  )}
                >
                  {item.name}
                  {item.done && item.doneLabel ? (
                    <span className="font-normal text-text-muted"> · {item.doneLabel}</span>
                  ) : null}
                </span>
                {item.note ? <span className="text-[12px] leading-4 text-text-muted">{item.note}</span> : null}
              </div>
            </div>
          ))}
        </div>

        {allergyNote ? (
          <div className="flex items-start gap-2 rounded-lg bg-warning-bg px-2.5 py-2">
            <AlertTriangle size={14} className="mt-0.5 shrink-0 text-warning" aria-hidden="true" />
            <p className="text-[12px] font-medium leading-4 text-warning">{allergyNote}</p>
          </div>
        ) : null}

        {footerSlot}

        {onAction || isReady ? (
          <button
            type="button"
            onClick={onAction}
            disabled={isReady || actionDisabled}
            className={cn(
              'w-full rounded-[10px] py-3 text-[15px] font-semibold leading-5 transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2',
              isReady
                ? 'cursor-not-allowed bg-page text-text-muted'
                : status === 'preparing'
                  ? 'bg-positive-solid text-white hover:brightness-95'
                  : 'bg-brand text-white hover:bg-brand-hover',
            )}
          >
            {actionLabel ?? statusActionMap[status]}
          </button>
        ) : null}
      </div>
    </div>
  )
}
