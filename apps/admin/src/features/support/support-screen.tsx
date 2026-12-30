import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import {
  Badge,
  Box,
  Button,
  Divider,
  EmptyState,
  FormField,
  Grid,
  Input,
  QueryState,
  Row,
  SegmentedControl,
  Select,
  Skeleton,
  Spacer,
  Stack,
  SUPPORT_STATUS,
  SupportThread,
  Text,
  Textarea,
  supportTime,
} from '@servd/ui'
import type { SupportStatus } from '@servd/ui'
import { HelpCircle, Search } from '@icons'
import { useOperators } from '../operators/api/use-operators'
import {
  useAddNote,
  useInbox,
  useReply,
  useTicketDetail,
  useUpdateTicket,
  type InboxQuery,
  type InboxTicket,
} from './api/use-support-inbox'

const STATUS_TABS: ReadonlyArray<{ value: SupportStatus | ''; label: string }> = [
  { value: '', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'waiting_on_you', label: 'Waiting on user' },
  { value: 'resolved', label: 'Resolved' },
]

const TOPIC: Record<string, string> = {
  page_wont_load: 'Page won’t load',
  payment_problem: 'Payment problem',
  order_problem: 'Order problem',
  account_access: 'Account access',
  billing: 'Billing',
  something_else: 'Something else',
}

function TicketRow({ t, active, onOpen }: Readonly<{ t: InboxTicket; active: boolean; onOpen: () => void }>) {
  const s = SUPPORT_STATUS[t.status] ?? SUPPORT_STATUS.open
  return (
    <button type="button" onClick={onOpen} aria-current={active ? 'true' : undefined} style={{ textAlign: 'left', width: '100%', cursor: 'pointer', border: 'none', background: 'none', padding: 0 }}>
      <Box bg={active ? 'brand-muted' : 'panel'} p={3} radius="input" border="border">
        <Stack gap={1}>
          <Row gap={2} align="center">
            <Text size="sm" weight="medium" truncate>
              {t.name}
            </Text>
            <Spacer grow />
            <Text size="xs" tone="text-muted">
              {supportTime(t.lastMessageAt)}
            </Text>
          </Row>
          <Text size="body-sm" truncate>
            {t.subject}
          </Text>
          <Row gap={2} align="center">
            <Text size="xs" tone="text-muted">
              {t.ref}
            </Text>
            <Badge variant={s.variant} size="sm">
              {s.label}
            </Badge>
            <Text size="xs" tone="text-muted">
              {t.assigneeName ? `· ${t.assigneeName}` : '· Unassigned'}
            </Text>
          </Row>
        </Stack>
      </Box>
    </button>
  )
}

function Detail({ id }: Readonly<{ id: string }>) {
  const detailQ = useTicketDetail(id)
  const reply = useReply(id)
  const note = useAddNote(id)
  const update = useUpdateTicket(id)
  const operatorsQ = useOperators()
  const [noteText, setNoteText] = useState('')

  return (
    <QueryState query={detailQ} skeleton={<Skeleton height={320} />}>
      {(d) => (
        <Stack gap={4}>
          <Grid cols={{ base: 1, md: 3 }} gap={3}>
            <FormField label="Status" htmlFor="ticket-status">
              <Select
                id="ticket-status"
                value={d.ticket.status}
                onChange={(e) => update.mutate({ status: e.target.value as SupportStatus })}
              >
                {(Object.keys(SUPPORT_STATUS) as SupportStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {SUPPORT_STATUS[s].label}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Assigned to" htmlFor="ticket-assignee">
              <Select
                id="ticket-assignee"
                value={d.ticket.assigneeId ?? ''}
                onChange={(e) => update.mutate({ assigneeId: e.target.value })}
              >
                <option value="">Unassigned</option>
                {(operatorsQ.data ?? []).filter((o) => o.active).map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name || o.email}
                  </option>
                ))}
              </Select>
            </FormField>
            <Stack gap={1}>
              <Text size="sm" weight="medium">
                From
              </Text>
              <Text size="body-sm">{d.ticket.name}</Text>
              <Text size="xs" tone="text-muted">
                {d.ticket.contact} · {TOPIC[d.ticket.topic] ?? d.ticket.topic} · {d.ticket.sourceApp || 'web'}
              </Text>
            </Stack>
          </Grid>

          {d.context ? (
            <Text size="xs" tone="text-muted">
              Details: {d.context}
            </Text>
          ) : null}

          <Box style={{ height: 380, display: 'flex', flexDirection: 'column' }}>
            <SupportThread
              viewer="admin"
              subject={d.ticket.subject}
              reference={d.ticket.ref}
              status={d.ticket.status}
              messages={d.messages.map((m) => ({ id: m.id, authorKind: m.authorKind, authorName: m.authorName, body: m.body, attachments: m.attachments, at: m.createdAt }))}
              onSend={async (body) => {
                await reply.mutateAsync(body)
              }}
            />
          </Box>

          <Divider />
          <Stack gap={2}>
            <Text size="sm" weight="medium">
              Internal notes
            </Text>
            <Text size="xs" tone="text-muted">
              Only the team sees these — never the person who wrote in.
            </Text>
            {d.notes.map((n) => (
              <Box key={n.id} bg="page" radius="input" p={3}>
                <Text size="body-sm">{n.body}</Text>
                <Text size="xs" tone="text-muted">
                  {n.adminName} · {supportTime(n.createdAt)}
                </Text>
              </Box>
            ))}
            <Textarea aria-label="Add an internal note" rows={2} value={noteText} placeholder="Add a note for the team…" onChange={(e) => setNoteText(e.target.value)} />
            <Row>
              <Spacer grow />
              <Button
                variant="secondary"
                loading={note.isPending}
                disabled={!noteText.trim()}
                onClick={() => note.mutate(noteText.trim(), { onSuccess: () => setNoteText('') })}
              >
                Add note
              </Button>
            </Row>
          </Stack>
        </Stack>
      )}
    </QueryState>
  )
}

/**
 * Admin · Support inbox (C-07). The team's side of Help & support: every ticket, filterable by status / assignee and
 * searchable; open one to read the thread, reply (the sender is emailed and sees it in the app), change its status,
 * assign it and leave internal notes. Gated on `admin:support`.
 *
 * @figma-screen Admin · Support inbox (no Figma design — built in the admin visual language)
 * @figma-status no-design
 * @route /admin/support  (+ /admin/support/:ticketId)
 */
export function SupportScreen() {
  const navigate = useNavigate()
  const { ticketId } = useParams<{ ticketId?: string }>()
  const [status, setStatus] = useState<SupportStatus | ''>('')
  const [assignee, setAssignee] = useState('')
  const [q, setQ] = useState('')
  const query: InboxQuery = { status, assignee, q }
  const inboxQ = useInbox(query)
  const operatorsQ = useOperators()
  const counts = inboxQ.data?.counts ?? {}
  const total = Object.values(counts).reduce((a, b) => a + (b ?? 0), 0)

  return (
    <Stack gap={4}>
      <Row gap={3} align="center">
        <SegmentedControl
          label="Filter by status"
          size="sm"
          options={STATUS_TABS.map((t) => ({
            value: t.value,
            label: `${t.label}  ${t.value === '' ? total : (counts[t.value] ?? 0)}`,
          }))}
          value={status}
          onChange={setStatus}
        />
        <Spacer grow />
        <Select aria-label="Assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)}>
          <option value="">Everyone</option>
          <option value="unassigned">Unassigned</option>
          {(operatorsQ.data ?? []).filter((o) => o.active).map((o) => (
            <option key={o.id} value={o.id}>
              {o.name || o.email}
            </option>
          ))}
        </Select>
        <Box style={{ width: 260 }}>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, reference" aria-label="Search the inbox" leftElement={<Search size={16} />} />
        </Box>
      </Row>

      <Grid cols={{ base: 1, lg: 3 }} gap={4}>
        <QueryState
          query={inboxQ}
          skeleton={<Skeleton height={320} />}
          isEmpty={(d) => d.tickets.length === 0}
          empty={<EmptyState icon={<HelpCircle size={24} />} title="Nothing here" message="No conversations match these filters." />}
        >
          {(d) => (
            <Stack gap={2}>
              {d.tickets.map((t) => (
                <TicketRow key={t.id} t={t} active={t.id === ticketId} onOpen={() => navigate(ROUTES.ADMIN.SUPPORT_TICKET.absPath.replace(':ticketId', t.id))} />
              ))}
            </Stack>
          )}
        </QueryState>
        <Box style={{ gridColumn: 'span 2' }}>
          {ticketId ? (
            <Detail id={ticketId} />
          ) : (
            <EmptyState icon={<HelpCircle size={24} />} title="Pick a conversation" message="Choose one on the left to read it, reply and add notes." />
          )}
        </Box>
      </Grid>
    </Stack>
  )
}
