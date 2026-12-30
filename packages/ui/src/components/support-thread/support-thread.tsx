import { useEffect, useRef, useState } from 'react'
import { cn } from '@servd/core'
import { Badge } from '../badge'
import { Button } from '../../primitives/button'
import { Textarea } from '../../primitives/textarea'
import { SUPPORT_STATUS, supportTime } from '../support-ticket-list/support-ticket-list'
import type { SupportStatus } from '../support-ticket-list/support-ticket-list'

export interface SupportMessageItem {
  id: string
  /** `user` = the person who opened the conversation, `admin` = the team. */
  authorKind: 'user' | 'admin'
  authorName: string
  body: string
  attachments: ReadonlyArray<string>
  at: string
}

export interface SupportThreadProps {
  subject: string
  reference: string
  status: SupportStatus
  messages: ReadonlyArray<SupportMessageItem>
  /** Sends a reply; reject with an Error (its message shows under the box) to fail. */
  onSend: (body: string) => Promise<void>
  /** Marks the conversation resolved / reopens it. Omit to hide the control. */
  onToggleResolved?: () => Promise<void>
  /** The viewer's side: their own messages align right. Default `user`. */
  viewer?: 'user' | 'admin'
  className?: string
}

/**
 * SupportThread — one conversation: the subject + reference + status, the messages (the viewer's on the right, the
 * other side's on the left), and a reply box. A resolved conversation offers "Reopen". Presentational: the app does
 * the sending.
 */
export function SupportThread({ subject, reference, status, messages, onSend, onToggleResolved, viewer = 'user', className }: Readonly<SupportThreadProps>) {
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const endRef = useRef<HTMLDivElement>(null)
  const s = SUPPORT_STATUS[status] ?? SUPPORT_STATUS.open

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'end' })
  }, [messages.length])

  async function send() {
    if (!body.trim() || busy) return
    setBusy(true)
    setError(undefined)
    try {
      await onSend(body.trim())
      setBody('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t send that. Try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={cn('flex min-h-0 flex-1 flex-col gap-[16px]', className)}>
      <div className="flex flex-col gap-[6px]">
        <h3 className="m-0 text-[16px] leading-[22px] font-semibold text-text">{subject}</h3>
        <div className="flex items-center gap-[8px] text-[12px] text-text-muted">
          <span>{reference}</span>
          <Badge variant={s.variant} size="sm">
            {s.label}
          </Badge>
        </div>
      </div>

      <ol className="m-0 flex min-h-0 flex-1 list-none flex-col gap-[12px] overflow-y-auto p-0">
        {messages.map((m) => {
          const mine = m.authorKind === viewer
          return (
            <li key={m.id} className={cn('flex flex-col gap-[4px]', mine ? 'items-end' : 'items-start')}>
              <span className="text-[12px] text-text-muted">{`${m.authorName || (m.authorKind === 'admin' ? 'Servd support' : 'You')} · ${supportTime(m.at)}`}</span>
              <div className={cn('max-w-[85%] rounded-card px-[14px] py-[10px] text-[14px] leading-5 whitespace-pre-wrap', mine ? 'bg-brand text-text-on-dark' : 'bg-page text-text')}>
                {m.body}
                {m.attachments.length > 0 ? (
                  <span className="mt-[6px] flex flex-wrap gap-[6px]">
                    {m.attachments.map((u) => (
                      <a key={u} href={u} target="_blank" rel="noreferrer" className="text-[12px] underline">
                        Screenshot
                      </a>
                    ))}
                  </span>
                ) : null}
              </div>
            </li>
          )
        })}
        <div ref={endRef} />
      </ol>

      <div className="flex flex-col gap-[8px]">
        <Textarea
          aria-label="Write a reply"
          rows={3}
          value={body}
          placeholder={status === 'resolved' ? 'Reply to reopen this conversation' : 'Write a reply…'}
          onChange={(e) => setBody(e.target.value)}
        />
        {error ? (
          <p role="alert" className="m-0 text-[13px] text-negative">
            {error}
          </p>
        ) : null}
        <div className="flex items-center justify-between gap-[8px]">
          {onToggleResolved ? (
            <Button variant="ghost" onClick={() => void onToggleResolved()}>
              {status === 'resolved' ? 'Reopen' : 'Mark as resolved'}
            </Button>
          ) : (
            <span />
          )}
          <Button variant="primary" loading={busy} disabled={!body.trim()} onClick={() => void send()}>
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}
