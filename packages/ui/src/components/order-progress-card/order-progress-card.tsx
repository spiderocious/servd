import { cn } from '@servd/core'
import { Check } from '../../icons'

export type OrderStepState = 'done' | 'active' | 'pending'

export interface OrderProgressStep {
  title: string
  /** Secondary line: a timestamp, "Time spent: 26:09"… */
  detail?: string
  state: OrderStepState
}

export interface OrderProgressOrder {
  id: string
  /** Tab label, e.g. "Order 1". */
  label: string
  steps: OrderProgressStep[]
  /** Optional call to action under the timeline (e.g. "Pay now"). */
  action?: { label: string; onClick: () => void; loading?: boolean }
  /** Small status text under the timeline (e.g. "Paid"). */
  note?: string
}

export interface OrderProgressCardProps {
  orders: OrderProgressOrder[]
  activeId: string
  onSelect: (id: string) => void
  className?: string
}

function StepIcon({ state }: { state: OrderStepState }) {
  if (state === 'done') {
    return (
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-positive-solid text-text-on-dark">
        <Check size={14} aria-hidden="true" />
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn('size-6 shrink-0 rounded-full border-[1.5px] border-dashed', state === 'active' ? 'border-brand bg-brand-muted' : 'border-border-strong')}
    />
  )
}

/**
 * OrderProgressCard — "Order in progress" (Figma 105:21633): a segmented control of the guest's orders
 * (Order 1, Order 2…) and, for the selected one, a vertical timeline — Order placed → being prepared →
 * ready → served — with a green check on completed steps and a dashed ring on the current/upcoming ones.
 * Presentational; the app derives steps from the tracked order status.
 */
export function OrderProgressCard({ orders, activeId, onSelect, className }: Readonly<OrderProgressCardProps>) {
  const active = orders.find((o) => o.id === activeId) ?? orders[0]
  if (!active) return null
  return (
    <section aria-label="Order in progress" className={cn('flex flex-col gap-2 rounded-lg border-[0.5px] border-border bg-page/40 p-4', className)}>
      <h3 className="font-display text-base leading-5 text-text">Order in progress</h3>

      {orders.length > 1 ? (
        <div role="tablist" className="flex h-8 items-center rounded-lg bg-page p-px">
          {orders.map((o) => {
            const selected = o.id === active.id
            return (
              <button
                key={o.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onSelect(o.id)}
                className={cn(
                  'flex h-full min-w-0 flex-1 cursor-pointer items-center justify-center rounded-lg px-2.5 text-sm font-medium leading-[21.6px] tracking-[-0.09px]',
                  selected ? 'bg-panel text-text shadow-[0_0_0_1px_#1414141c]' : 'text-text-muted',
                )}
              >
                <span className="truncate">{o.label}</span>
              </button>
            )
          })}
        </div>
      ) : null}

      <ol className="flex flex-col pt-2">
        {active.steps.map((s, i) => {
          const last = i === active.steps.length - 1
          return (
            <li key={s.title} className="relative flex gap-3.5 pb-4 last:pb-0">
              {!last ? (
                <span
                  aria-hidden="true"
                  className={cn('absolute left-[11.5px] top-7 h-[calc(100%-1.5rem)] w-px', s.state === 'done' ? 'bg-positive-solid' : 'bg-border-strong')}
                />
              ) : null}
              <StepIcon state={s.state} />
              <div className="flex min-w-0 flex-col gap-1 pt-0.5">
                <p className={cn('text-sm font-medium leading-5', s.state === 'pending' ? 'text-text-muted' : 'text-text')}>{s.title}</p>
                {s.detail ? <p className="text-sm leading-5 text-text-muted">{s.detail}</p> : null}
              </div>
            </li>
          )
        })}
      </ol>

      {active.action || active.note ? (
        <div className="flex items-center justify-between gap-3 pt-2">
          {active.note ? <span className="text-sm font-medium text-positive">{active.note}</span> : <span />}
          {active.action ? (
            <button
              type="button"
              onClick={active.action.onClick}
              disabled={active.action.loading}
              className="inline-flex h-9 cursor-pointer items-center rounded-pill bg-brand px-4 text-sm font-medium text-text-on-dark hover:bg-brand-hover disabled:opacity-60"
            >
              {active.action.loading ? 'One moment…' : active.action.label}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
