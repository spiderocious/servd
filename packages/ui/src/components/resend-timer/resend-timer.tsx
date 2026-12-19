import { cn } from '@servd/core'

export interface ResendTimerProps {
  /** Seconds until resend is allowed; `<= 0` enables the link. */
  secondsLeft: number
  onResend?: () => void
  className?: string
}

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * ResendTimer — the "Didn't get it? Resend in m:ss" line under an OTP input that turns into a
 * "Resend code" link once the countdown reaches zero. Ported from the old frontend
 * `ui/components/resend-timer.tsx`; same design + behavior, Tailwind in v4 shorthand.
 */
export function ResendTimer({ secondsLeft, onResend, className }: Readonly<ResendTimerProps>) {
  const canResend = secondsLeft <= 0

  return (
    <p className={cn('text-sm leading-5 text-text-muted', className)}>
      {canResend ? (
        <>
          Didn&apos;t get it?{' '}
          <button
            type="button"
            onClick={onResend}
            className="font-medium text-brand hover:underline"
          >
            Resend code
          </button>
        </>
      ) : (
        <>Didn&apos;t get it? Resend in {formatTime(secondsLeft)}</>
      )}
    </p>
  )
}
