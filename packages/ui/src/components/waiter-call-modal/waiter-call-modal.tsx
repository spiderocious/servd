import { cn } from '@servd/core'
import { X, Bell, Check } from '@icons'

export type WaiterCallState = 'finding' | 'on_the_way' | 'arrived'

export interface WaiterCallStep {
  label: string
  subtitle?: string
  state: 'done' | 'active' | 'pending'
}

export interface WaiterCallModalProps {
  callState: WaiterCallState
  reason?: string
  tableLabel?: string
  etaSeconds?: number
  etaTotalSeconds?: number
  steps?: WaiterCallStep[]
  onCancel?: () => void
  onClose?: () => void
  className?: string
}

function formatEta(secs: number): string {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const DEFAULT_STEPS: WaiterCallStep[] = [
  { label: 'Request sent', subtitle: '12:31 pm', state: 'done' },
  { label: 'Waiting for a waiter', subtitle: 'Usually under 30 seconds', state: 'active' },
  { label: 'On the way', state: 'pending' },
  { label: 'At your table', state: 'pending' },
]

const STATE_TITLES: Record<WaiterCallState, string> = {
  finding: 'Finding you a waiter',
  on_the_way: 'Waiter is on the way',
  arrived: 'Waiter has arrived',
}

// ETA ring — 140×140px SVG (Track + Progress arcs). Raw px geometry preserved (no shorthand equivalent).
function EtaRing({ seconds, totalSeconds }: { seconds: number; totalSeconds: number }) {
  const r = 60
  const cx = 70
  const cy = 70
  const circumference = 2 * Math.PI * r
  // Progress goes from full → empty as seconds decrease.
  const progress = totalSeconds > 0 ? seconds / totalSeconds : 0.8
  const dashOffset = circumference * (1 - progress)

  return (
    <div className="relative size-[140px] shrink-0">
      <svg
        width="140"
        height="140"
        viewBox="0 0 140 140"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--color-border-subtle)" strokeWidth="6" />
        {/* Progress arc */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--color-brand-primary)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      {/* Inner time text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[34px] font-semibold leading-[40px] tabular-nums text-text">
          {formatEta(seconds)}
        </span>
        <span className="text-[12px] leading-4 text-text-muted">est. arrival</span>
      </div>
    </div>
  )
}

/**
 * WaiterCallModal — the guest "call a waiter" progress modal: a context chip + close button, a 140px
 * ETA countdown ring, a state headline, a step timeline, and a cancel-request button. Ported from the
 * old frontend `ui/components/waiter-call-modal.tsx`; same design + behavior, Tailwind v4 shorthand.
 * The chip base `#e4e4e1` → `bg-nav-item-active` (it is that token); its hover `#d8d6d2` has no token,
 * so it is kept exact and documented. The shadow + ring px geometry are preserved verbatim.
 */
export function WaiterCallModal({
  callState,
  reason,
  tableLabel,
  etaSeconds = 158,
  etaTotalSeconds = 180,
  steps = DEFAULT_STEPS,
  onCancel,
  onClose,
  className,
}: Readonly<WaiterCallModalProps>) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className={cn(
        'flex w-full max-w-sm flex-col items-center gap-[20px] rounded-[24px] bg-panel p-[20px] shadow-[0px_24px_48px_-12px_rgba(0,0,0,0.25)]',
        className,
      )}
    >
      {/* Top bar */}
      <div className="flex w-full items-center justify-between">
        {tableLabel || reason ? (
          <div className="flex items-center gap-[6px] rounded-pill bg-nav-item-active px-[10px] py-[6px]">
            <Bell size={14} className="shrink-0 text-text-muted" aria-hidden="true" />
            <span className="whitespace-nowrap text-[12px] font-medium leading-4 text-text-muted">
              {tableLabel}
              {reason ? ` · ${reason}` : ''}
            </span>
          </div>
        ) : (
          <div />
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[16px] bg-nav-item-active text-text-muted transition-colors hover:bg-[#d8d6d2]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* ETA countdown ring */}
      <EtaRing seconds={etaSeconds} totalSeconds={etaTotalSeconds} />

      {/* Headline */}
      <div className="flex w-full flex-col items-center gap-[6px] text-center">
        <h2 className="font-display text-[26px] leading-[30px] text-text">{STATE_TITLES[callState]}</h2>
        <p className="text-[13px] leading-[18px] text-text-muted">
          Your request is with the floor team. Keep browsing, we&apos;ll update you here.
        </p>
      </div>

      {/* Steps */}
      <div className="flex w-full flex-col gap-[14px] rounded-[16px] bg-page p-[16px]">
        {steps.map((step) => (
          <div key={step.label} className="flex h-[40px] items-start gap-[12px]">
            {/* Indicator */}
            <div
              className={cn(
                'flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[12px]',
                step.state === 'done'
                  ? 'bg-positive'
                  : step.state === 'active'
                    ? 'border-[2px] border-brand bg-brand-muted'
                    : 'border-[1.5px] border-border',
              )}
            >
              {step.state === 'done' && <Check size={12} className="text-white" />}
              {step.state === 'active' && <div className="h-[8px] w-[8px] rounded-full bg-brand" />}
            </div>

            {/* Text */}
            <div className="flex min-w-0 flex-col gap-[2px]">
              <p
                className={cn(
                  'text-sm font-medium leading-5',
                  step.state === 'pending' ? 'text-text-muted' : 'text-text',
                )}
              >
                {step.label}
              </p>
              {step.subtitle && step.state !== 'pending' && (
                <p className="text-[12px] leading-4 text-text-muted">{step.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Cancel */}
      {onCancel && (
        <div className="w-full">
          <button
            type="button"
            onClick={onCancel}
            className="flex w-full items-center justify-center rounded-pill border border-border px-[20px] py-[15px] text-[15px] font-semibold leading-5 text-text transition-colors hover:bg-page"
          >
            Cancel request
          </button>
        </div>
      )}
    </div>
  )
}
