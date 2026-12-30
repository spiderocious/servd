import type { ReactNode } from 'react'
import { cn } from '@servd/core'
import { Badge } from '../badge'
import type { BadgeProps } from '../badge'

export type SupportStatus = 'open' | 'in_progress' | 'waiting_on_you' | 'resolved'

export const SUPPORT_STATUS: Record<SupportStatus, { label: string; variant: BadgeProps['variant'] }> = {
  open: { label: 'Open', variant: 'info' },
  in_progress: { label: 'In progress', variant: 'brand' },
  waiting_on_you: { label: 'Waiting on you', variant: 'warning' },
  resolved: { label: 'Resolved', variant: 'positive' },
}

/** A short relative time: "6:10 pm" today, "22 Dec" otherwise. */
export function supportTime(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase()
  return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })
}

export interface SupportTicketItem {
  id: string
  ref: string
  subject: string
  preview: string
  status: SupportStatus
  unread: boolean
  at: string
}

export interface SupportTicketListProps {
  tickets: ReadonlyArray<SupportTicketItem>
  onOpen: (id: string) => void
  /** Rendered under the list (a "New message" button). */
  footer?: ReactNode
  className?: string
}

/**
 * SupportTicketList — a user's conversations with support: a subject, the latest message, a status chip and an
 * unread dot, newest first. Presentational; the app supplies the rows and what opening one does.
 */
export function SupportTicketList({ tickets, onOpen, footer, className }: Readonly<SupportTicketListProps>) {
  return (
    <div className={cn('flex flex-col gap-[12px]', className)}>
      <ul className="m-0 flex list-none flex-col divide-y divide-border p-0">
        {tickets.map((t) => {
          const s = SUPPORT_STATUS[t.status] ?? SUPPORT_STATUS.open
          return (
            <li key={t.id}>
              <button type="button" onClick={() => onOpen(t.id)} className="flex w-full flex-col gap-[4px] py-[14px] text-left transition-colors hover:bg-page">
                <span className="flex items-center gap-[8px]">
                  {t.unread ? <span aria-label="Unread reply" className="h-[8px] w-[8px] shrink-0 rounded-full bg-brand" /> : null}
                  <span className={cn('min-w-0 flex-1 truncate text-[14px] leading-5 text-text', t.unread ? 'font-semibold' : 'font-medium')}>{t.subject}</span>
                  <span className="shrink-0 text-[12px] text-text-muted">{supportTime(t.at)}</span>
                </span>
                <span className="flex items-center gap-[8px]">
                  <span className="min-w-0 flex-1 truncate text-[13px] leading-[18px] text-text-muted">{t.preview}</span>
                  <Badge variant={s.variant} size="sm">{s.label}</Badge>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {footer}
    </div>
  )
}
