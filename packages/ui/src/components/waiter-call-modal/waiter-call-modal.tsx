import { cn } from '@servd/core'
import { AlertTriangle, Check, ServiceBell, X } from '../../icons'

export type WaiterCallState = 'finding' | 'on_the_way' | 'arrived' | 'late'

export interface WaiterCallStep {
  label: string
  subtitle?: string
  state: 'done' | 'active' | 'pending'
}

export interface WaiterCallAction {
  label: string
  onClick: () => void
  /** Shows the concierge bell before the label ("Call again"). */
  bell?: boolean
}

export interface WaiterCallModalProps {
  callState: WaiterCallState
  /** The context chip, e.g. "Table 2 · Get the bill". */
  tag?: string
  headline: string
  subtitle: string
  /** Seconds left (finding / on the way) or seconds OVER the estimate (late). */
  seconds?: number
  /** The estimate the ring counts against. */
  totalSeconds?: number
  steps?: WaiterCallStep[]
  /** Amber notice under the headline (late: "We've flagged Table 2 to the manager…"). */
  notice?: string
  /** Filled brand button ("Done" on arrival, "Call again" when late). */
  primary?: WaiterCallAction
  /** Outline "Cancel request" button (finding / on the way / late). */
  onCancel?: () => void
  onClose?: () => void
  className?: string
}

const clock = (secs: number) => `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`

const RING_COLOR: Record<WaiterCallState, string> = {
  finding: 'var(--color-brand-primary)',
  on_the_way: 'var(--color-brand-primary)',
  arrived: 'var(--color-positive-solid)',
  late: 'var(--color-passed-fg)',
}

/** The 140px countdown ring: grey track, a coloured arc for time elapsed (full when late), a centre readout. */
function Ring({ state, seconds, totalSeconds }: { state: WaiterCallState; seconds: number; totalSeconds: number }) {
  const r = 63
  const c = 2 * Math.PI * r
  const elapsed = state === 'late' || state === 'arrived' ? 1 : totalSeconds > 0 ? Math.min(1, Math.max(0, (totalSeconds - seconds) / totalSeconds)) : 0
  return (
    <div className="relative size-[140px] shrink-0">
      <svg width="140" height="140" viewBox="0 0 140 140" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--color-border-subtle)" strokeWidth="7" />
        <circle
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke={RING_COLOR[state]}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - elapsed)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {state === 'arrived' ? (
          <span className="flex size-[60px] items-center justify-center rounded-full bg-positive-solid text-text-on-dark">
            <Check size={28} aria-hidden="true" />
          </span>
        ) : (
          <>
            <span className={cn('font-semibold leading-10 tabular-nums', state === 'late' ? 'text-[28px]' : 'text-[34px]', state === 'late' ? 'text-passed-fg' : 'text-text')}>
              {state === 'late' ? '+' : ''}
              {clock(seconds)}
            </span>
            <span className={cn('text-xs leading-4', state === 'late' ? 'text-passed-fg' : 'text-text-muted')}>
              {state === 'late' ? 'over estimate' : 'est. arrival'}
            </span>
          </>
        )}
      </div>
    </div>
  )
}

function Step({ step }: { step: WaiterCallStep }) {
  return (
    <li className="flex min-h-10 items-start gap-3">
      {step.state === 'done' ? (
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-positive-solid text-text-on-dark">
          <Check size={14} aria-hidden="true" />
        </span>
      ) : step.state === 'active' ? (
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brand bg-panel" aria-hidden="true">
          <span className="size-2 rounded-full bg-brand" />
        </span>
      ) : (
        <span className="size-6 shrink-0 rounded-full border-[1.5px] border-border" aria-hidden="true" />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className={cn('text-sm font-medium leading-5', step.state === 'pending' ? 'text-text-muted' : 'text-text')}>{step.label}</p>
        {step.subtitle ? <p className="text-xs leading-4 text-text-muted">{step.subtitle}</p> : null}
      </div>
    </li>
  )
}

/**
 * WaiterCallModal — the guest "call a waiter" status card (Figma 2036:2063 finding · 2036:2413 on the way
 * · 2036:2763 arrived · 2036:3108 taking longer · 2036:6581 desktop). A context chip + close, the 140px
 * countdown ring (blue → green on arrival → amber "+00:42 over estimate" when late), the headline and
 * sentence, then either the step timeline or, when late, an amber notice; a brand primary button and an
 * outline "Cancel request". Presentational — the app derives every string from the live call.
 */
export function WaiterCallModal({
  callState,
  tag,
  headline,
  subtitle,
  seconds = 0,
  totalSeconds = 180,
  steps,
  notice,
  primary,
  onCancel,
  onClose,
  className,
}: Readonly<WaiterCallModalProps>) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-4">
      <div
        role="dialog"
        aria-label="Waiter call status"
        className={cn('flex w-full max-w-[400px] flex-col items-center gap-5 overflow-hidden rounded-3xl bg-panel p-5 shadow-[0_24px_48px_-12px_#00000040]', className)}
      >
        <div className="flex w-full items-center justify-between">
          {tag ? (
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-nav-item-active px-2.5 py-1.5 text-xs font-medium leading-4 text-text-muted">
              <ServiceBell size={14} />
              {tag}
            </span>
          ) : (
            <span />
          )}
          {onClose ? (
            <button type="button" onClick={onClose} aria-label="Close" className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-nav-item-active text-text">
              <X size={16} />
            </button>
          ) : null}
        </div>

        <Ring state={callState} seconds={seconds} totalSeconds={totalSeconds} />

        <div className="flex w-full flex-col items-center gap-1.5 text-center">
          <h2 className="font-display text-[26px] leading-[30px] text-text">{headline}</h2>
          <p className="text-[13px] leading-[18px] text-text-muted">{subtitle}</p>
        </div>

        {notice ? (
          <div role="status" className="flex w-full items-start gap-3 rounded-xl border border-warning-border bg-warning-bg p-3 text-[13px] leading-[18px] text-passed-fg">
            <AlertTriangle size={18} aria-hidden="true" className="mt-px shrink-0" />
            <p>{notice}</p>
          </div>
        ) : null}

        {steps && steps.length > 0 ? (
          <ol className="flex w-full flex-col gap-3.5 rounded-2xl bg-page p-4">
            {steps.map((s) => (
              <Step key={s.label} step={s} />
            ))}
          </ol>
        ) : null}

        <div className="flex w-full flex-col gap-2">
          {primary ? (
            <button
              type="button"
              onClick={primary.onClick}
              className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-brand px-5 text-[15px] font-semibold leading-5 text-text-on-dark hover:bg-brand-hover"
            >
              {primary.bell ? <ServiceBell size={16} /> : null}
              {primary.label}
            </button>
          ) : null}
          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="flex h-[50px] w-full cursor-pointer items-center justify-center rounded-pill border border-border px-5 text-[15px] font-semibold leading-5 text-text hover:bg-page"
            >
              Cancel request
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
