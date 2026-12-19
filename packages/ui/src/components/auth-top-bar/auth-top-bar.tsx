import { cn } from '@servd/core'
import type { ReactNode } from 'react'

export interface AuthTopBarProps {
  /** The brand mark at the left. Defaults to a text "Servd" wordmark; pass an `<img>` for the logo. */
  logo?: ReactNode
  onContactSupport?: () => void
  onLoginOrSignup?: () => void
  loginLabel?: string
  className?: string
}

/**
 * AuthTopBar — the top bar on the auth / onboarding screens: brand mark at the left, a "Need help?
 * Contact support" link (md+) and a Log in / Sign up pill at the right. Ported from the old frontend
 * `ui/components/auth-top-bar.tsx`; same design + behavior, Tailwind in v4 shorthand.
 *
 * The old component bundled a wordmark asset. `@servd/ui` stays asset-free, so the mark is a `logo`
 * ReactNode slot (defaults to a display-font "Servd" text wordmark); the app passes its real logo.
 */
export function AuthTopBar({
  logo,
  onContactSupport,
  onLoginOrSignup,
  loginLabel = 'Log in',
  className,
}: Readonly<AuthTopBarProps>) {
  return (
    <header
      className={cn(
        'flex w-full items-center justify-between border-b border-border bg-panel py-[12px] px-[16px] md:h-[72px] md:py-[20px] md:px-[78px]',
        className,
      )}
    >
      {logo ?? (
        <span className="font-display text-[20px] font-bold leading-[20.578px] text-text">Servd</span>
      )}

      <div className="flex items-center gap-6">
        <span className="hidden text-sm leading-5 text-text-muted md:inline">
          Need help?{' '}
          <button
            type="button"
            onClick={onContactSupport}
            className="font-medium text-brand hover:underline"
          >
            Contact support
          </button>
        </span>
        <button
          type="button"
          onClick={onLoginOrSignup}
          className="inline-flex h-10 items-center rounded-pill border border-border-strong px-5 text-sm font-medium text-text transition-colors hover:bg-page"
        >
          {loginLabel}
        </button>
      </div>
    </header>
  )
}
