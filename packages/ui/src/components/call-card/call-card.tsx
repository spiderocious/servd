import { cn } from '@servd/core'
import { Clock, Bell } from '@icons'
import type { HTMLAttributes } from 'react'

export interface CallCardProps extends HTMLAttributes<HTMLDivElement> {
  tableNumber: number | string
  /** Small caption above the table value. Default "TABLE"; pass `null` to show only the value (a short tag like "T8"). */
  tableCaption?: string | null
  reason: string
  location?: string
  note?: string
  timer?: string
  onAccept?: () => void
  onPass?: () => void
  /** Disables the accept button while an accept is in flight. */
  accepting?: boolean
}

/**
 * CallCard — a waiter "call" card: a table tile, the reason + location, an optional timer pill and
 * note bubble, and Pass / Accept actions. Ported from the old frontend `ui/components/call-card.tsx`;
 * same design + behavior, the exact Figma geometry preserved (`p-[16px]`, `52×52` tile, `rounded-[16px]`).
 * The note bubble's hardcoded `bg-[#efefed]` → `bg-kbd-bg` (same value in light, now themes in dark).
 *
 * Shared contract only. The live waiter calls screen (`waiter/screen/waiter-calls-screen.tsx`) uses a
 * richer 3-state card (waiting / accepted / done, tone-driven tile, a whole-card open overlay,
 * call-for-help / mark-done actions); that richer variant is deferred to the screen port per the
 * user's cards-milestone decision (separate components, not a shared expand) — Agent 2 keeps it local.
 */
export function CallCard({
  tableNumber,
  tableCaption = 'TABLE',
  reason,
  location,
  note,
  timer,
  onAccept,
  onPass,
  accepting = false,
  className,
  ...rest
}: Readonly<CallCardProps>) {
  return (
    <div
      className={cn(
        'flex flex-col gap-[14px] rounded-[16px] border border-border bg-panel p-[16px]',
        className,
      )}
      {...rest}
    >
      <div className="flex items-start gap-[12px]">
        <div
          className="flex h-[52px] w-[52px] shrink-0 flex-col items-center justify-center rounded-[12px] bg-warning-bg"
          aria-hidden="true"
        >
          {tableCaption ? (
            <span className="text-[9px] font-semibold uppercase leading-[12px] tracking-[0.6px] text-warning">
              {tableCaption}
            </span>
          ) : null}
          <span className="text-[20px] font-semibold leading-[24px] text-warning">{tableNumber}</span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <span className="text-[16px] font-semibold leading-[22px] text-text">{reason}</span>
          {location ? (
            <span className="text-[13px] font-normal leading-[18px] text-text-muted">{location}</span>
          ) : null}
        </div>

        {timer ? (
          <div className="flex shrink-0 items-center gap-[4px] rounded-pill bg-warning-bg px-[8px] py-[3px]">
            <Clock size={12} className="text-warning" aria-hidden="true" />
            <span className="text-[11px] font-semibold leading-[16px] text-warning">{timer}</span>
          </div>
        ) : null}
      </div>

      {note ? (
        <div className="rounded-[10px] bg-kbd-bg px-[12px] py-[10px]">
          <p className="text-[13px] font-normal leading-[18px] text-text">&ldquo;{note}&rdquo;</p>
        </div>
      ) : null}

      <div className="flex items-start gap-[8px]">
        {onPass ? (
          <button
            type="button"
            onClick={onPass}
            className="inline-flex shrink-0 items-center justify-center rounded-pill border border-border px-[16px] py-[12px] text-sm font-semibold leading-5 text-text transition-colors hover:bg-page"
          >
            Pass
          </button>
        ) : null}
        {onAccept ? (
          <button
            type="button"
            onClick={onAccept}
            disabled={accepting}
            className="inline-flex flex-1 items-center justify-center gap-[8px] rounded-pill bg-brand px-[16px] py-[12px] text-sm font-semibold leading-5 text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
          >
            <Bell size={16} aria-hidden="true" />
            Accept call
          </button>
        ) : null}
      </div>
    </div>
  )
}
