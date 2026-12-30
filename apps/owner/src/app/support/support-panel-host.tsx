import { useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { ContactSupportDialog, EmptyState, Button, Spinner, Stack, SupportPanel, SupportThread, SupportTicketList, Text } from '@servd/ui'
import type { SupportMessageItem, SupportTicketItem } from '@servd/ui'
import { presignAndUpload, submitSupportRequest } from '@servd/api'
import { HelpCircle } from '@icons'
import { describeContext, registerPanelOpener } from '../contact-support'
import {
  supportKeys,
  useSendSupportMessage,
  useSetSupportResolved,
  useSupportPrefill,
  useSupportThread,
  useSupportTickets,
  type SupportMessage,
  type SupportTicket,
} from './use-support'

const SOURCE_APP = 'owner'

const toItem = (t: SupportTicket): SupportTicketItem => ({
  id: t.id, ref: t.ref, subject: t.subject, preview: t.preview, status: t.status, unread: t.unread, at: t.lastMessageAt,
})
const toMessage = (m: SupportMessage): SupportMessageItem => ({
  id: m.id, authorKind: m.authorKind, authorName: m.authorName, body: m.body, attachments: m.attachments, at: m.createdAt,
})

function ThreadView({ id }: Readonly<{ id: string }>) {
  const q = useSupportThread(id)
  const send = useSendSupportMessage(id)
  const resolve = useSetSupportResolved(id)
  if (q.isLoading || !q.data) {
    return (
      <Stack gap={3} align="center" style={{ paddingBlock: 32 }}>
        {q.isError ? <Text tone="text-muted">We couldn’t open that conversation.</Text> : <Spinner size="lg" />}
      </Stack>
    )
  }
  const t = q.data.ticket
  return (
    <SupportThread
      subject={t.subject}
      reference={t.ref}
      status={t.status}
      messages={q.data.messages.map(toMessage)}
      onSend={async (body) => {
        await send.mutateAsync(body)
      }}
      onToggleResolved={async () => {
        await resolve.mutateAsync(t.status !== 'resolved')
      }}
    />
  )
}

/**
 * Help & support for a signed-in user (C-07): their own conversations — an empty state that goes straight to "new
 * message", a list with unread dots and status chips, and a two-way thread with Mark as resolved / Reopen. A dialog
 * on desktop, a full-height sheet on phone. Mounted once in the owner shell (it needs the query client); anything can
 * open it through `openContactSupport()`.
 */
export function SupportPanelHost() {
  const qc = useQueryClient()
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'list' | 'thread' | 'new'>('list')
  const [id, setId] = useState<string | null>(null)
  const [context, setContext] = useState<string | undefined>()
  const [created, setCreated] = useState(false)

  const ticketsQ = useSupportTickets(open)
  const prefillQ = useSupportPrefill(open)
  const tickets = useMemo(() => ticketsQ.data ?? [], [ticketsQ.data])

  useEffect(
    () =>
      registerPanelOpener((extra) => {
        setContext(describeContext(extra))
        setCreated(false)
        setId(null)
        setView('list')
        setOpen(true)
      }),
    [],
  )

  // No conversations yet → straight to a new message (the "empty state → create" flow).
  const empty = ticketsQ.isSuccess && tickets.length === 0 && !created
  const effective = view === 'list' && empty ? 'new' : view

  const close = () => {
    setOpen(false)
    void qc.invalidateQueries({ queryKey: supportKeys.unread() })
  }

  if (!open) return null

  if (effective === 'new') {
    return (
      <ContactSupportDialog
        open
        repliesInApp
        onClose={() => (tickets.length > 0 || created ? setView('list') : close())}
        {...(context ? { contextLine: context } : {})}
        defaultName={prefillQ.data?.name ?? ''}
        defaultContact={prefillQ.data?.contact ?? ''}
        onUpload={(file) => presignAndUpload(file, 'support')}
        onSubmit={async (v) => {
          const res = await submitSupportRequest({ ...v, ...(context ? { context } : {}), sourceApp: SOURCE_APP })
          setCreated(true)
          await qc.invalidateQueries({ queryKey: supportKeys.tickets() })
          return { ref: res.ref, ...(res.id ? { id: res.id } : {}) }
        }}
        onViewConversation={(tid) => {
          setId(tid)
          setView('thread')
        }}
      />
    )
  }

  return (
    <SupportPanel
      open
      onClose={close}
      title={effective === 'thread' ? 'Conversation' : 'Help & support'}
      {...(effective === 'thread' ? { onBack: () => setView('list') } : {})}
    >
      {effective === 'thread' && id ? (
        <ThreadView id={id} />
      ) : ticketsQ.isLoading ? (
        <Stack align="center" style={{ paddingBlock: 32 }}>
          <Spinner size="lg" />
        </Stack>
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={<HelpCircle size={24} />}
          title="No conversations yet"
          message="Ask us anything — we reply here and by email."
          action={
            <Button variant="primary" onClick={() => setView('new')}>
              New message
            </Button>
          }
        />
      ) : (
        <SupportTicketList
          tickets={tickets.map(toItem)}
          onOpen={(tid) => {
            setId(tid)
            setView('thread')
          }}
          footer={
            <Button variant="secondary" fullWidth onClick={() => setView('new')}>
              New message
            </Button>
          }
        />
      )}
    </SupportPanel>
  )
}
