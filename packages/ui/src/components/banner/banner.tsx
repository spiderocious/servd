import { cn } from '@servd/core'
import { Info, CheckCircle2, AlertTriangle, XCircle } from '@icons'
import type { ReactNode } from 'react'

type BannerType = 'info' | 'positive' | 'warning' | 'negative'

export interface BannerProps {
  type?: BannerType
  /** The message content. */
  message: ReactNode
  /** Optional trailing action label (renders a button). */
  linkLabel?: string
  /** Called when the trailing action is clicked. */
  onLinkClick?: () => void
  className?: string
}

const configs: Record<BannerType, { icon: ReactNode; surface: string; link: string }> = {
  info: {
    icon: <Info size={16} />,
    surface: 'bg-info-bg border-info-border text-info',
    link: 'text-info font-semibold underline-offset-2 hover:underline',
  },
  positive: {
    icon: <CheckCircle2 size={16} />,
    surface: 'bg-positive-bg border-positive-border text-positive',
    link: 'text-positive font-semibold underline-offset-2 hover:underline',
  },
  warning: {
    icon: <AlertTriangle size={16} />,
    surface: 'bg-warning-bg border-warning-border text-warning',
    link: 'text-warning font-semibold underline-offset-2 hover:underline',
  },
  negative: {
    icon: <XCircle size={16} />,
    surface: 'bg-negative-bg border-negative-border text-negative',
    link: 'text-negative font-semibold underline-offset-2 hover:underline',
  },
}

/**
 * Banner — a full-width inline status message (`role="alert"`) with a leading status icon and an
 * optional trailing action. Ported from the old frontend `ui/components/banner.tsx`; same design +
 * behavior, status colors rewritten to v4 shorthand.
 */
export function Banner({
  type = 'info',
  message,
  linkLabel,
  onLinkClick,
  className,
}: Readonly<BannerProps>) {
  const config = configs[type]

  return (
    <div
      role="alert"
      className={cn(
        'flex h-10 w-full items-center gap-2.5 rounded-input border px-4 text-sm leading-5',
        config.surface,
        className,
      )}
    >
      <span className="shrink-0">{config.icon}</span>
      <span className="flex-1">{message}</span>
      {linkLabel ? (
        <button type="button" onClick={onLinkClick} className={cn('ml-1 shrink-0', config.link)}>
          {linkLabel}
        </button>
      ) : null}
    </div>
  )
}
