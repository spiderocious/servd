import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@servd/core'

export interface ActionBannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Leading glyph (an @icons node). */
  icon?: ReactNode
  title: string
  description?: string
  /** The trailing action (a Button). */
  action?: ReactNode
}

/**
 * ActionBanner — a quiet grey panel with a leading icon, a title + description and one trailing action
 * ("Automatic payouts are off — … [Turn on]"). Neutral by design (no status colour): it states a setting and
 * offers to change it. Distinct from `Banner` (a coloured status message with a text link).
 */
export function ActionBanner({ icon, title, description, action, className, ...rest }: Readonly<ActionBannerProps>) {
  return (
    <div className={cn('flex items-center gap-[12px] rounded-card bg-page px-[16px] py-[14px] max-md:flex-wrap', className)} {...rest}>
      {icon ? <span className="shrink-0 text-brand" aria-hidden="true">{icon}</span> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <p className="text-[14px] leading-5 font-medium text-text">{title}</p>
        {description ? <p className="text-[13px] leading-[18px] text-text-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
