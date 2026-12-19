import { cn } from '@servd/core'
import { ChevronRight } from '@icons'
import type { ReactNode } from 'react'

export interface ListRowProps {
  /** Leading slot — avatar, icon, index. */
  leading?: ReactNode
  /** Primary line (required). */
  title: string
  /** Secondary line under the title. */
  subtitle?: string
  /** Trailing primary value (right-aligned, emphasized). */
  value?: ReactNode
  /** Trailing secondary line under the value. */
  meta?: ReactNode
  /** Trailing status slot — a Badge/pill shown before the chevron. */
  status?: ReactNode
  /** Makes the row a button; also shows the chevron + hover. */
  onClick?: () => void
  className?: string
}

/**
 * ListRow — a single row in a list: leading slot, title/subtitle, an optional trailing value/meta,
 * an optional trailing `status` pill, and a chevron when it's clickable. Ported from the old frontend
 * `ui/components/list-row.tsx` with one API addition: `status`, folded in because real report screens
 * needed a trailing status pill and had hand-rolled a local ListRow to get it (see Examples).
 */
export function ListRow({
  leading,
  title,
  subtitle,
  value,
  meta,
  status,
  onClick,
  className,
}: Readonly<ListRowProps>) {
  const Tag = onClick ? 'button' : 'div'

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={cn(
        'flex h-16 w-full items-center gap-3 border-b border-border bg-panel px-4 text-left last:border-b-0',
        onClick && 'transition-colors hover:bg-page',
        className,
      )}
    >
      {leading ? <div className="shrink-0">{leading}</div> : null}

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium leading-5 text-text">{title}</p>
        {subtitle ? (
          <p className="truncate text-[13px] leading-[18px] text-text-muted">{subtitle}</p>
        ) : null}
      </div>

      {value !== undefined || meta !== undefined ? (
        <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
          {value !== undefined ? (
            <span className="text-[15px] font-semibold leading-5 text-text">{value}</span>
          ) : null}
          {meta !== undefined ? (
            <span className="text-[13px] leading-[18px] text-text-muted">{meta}</span>
          ) : null}
        </div>
      ) : null}

      {status !== undefined ? <div className="shrink-0">{status}</div> : null}

      {onClick ? <ChevronRight size={16} className="shrink-0 text-text-muted" /> : null}
    </Tag>
  )
}
