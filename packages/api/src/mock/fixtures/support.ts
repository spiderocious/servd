/**
 * Mock fixture for contact support (C-07):
 *   POST /support/requests → { ref, name }   ({ name, contact, topic, message, … })
 */
import { mockError, registerMocks, type MockContext } from '../mock-registry'

let seq = 2480

interface MockMessage {
  id: string
  authorKind: 'user' | 'admin'
  authorName: string
  body: string
  attachments: string[]
  createdAt: string
}
interface MockTicket {
  id: string
  ref: string
  topic: string
  name: string
  contact: string
  status: 'open' | 'in_progress' | 'waiting_on_you' | 'resolved'
  messages: MockMessage[]
  notes: Array<{ id: string; adminName: string; body: string; createdAt: string }>
  assigneeId: string
  assigneeName: string
  unread: boolean
  createdAt: string
  lastMessageAt: string
}

const mid = () => `m_${Math.random().toString(36).slice(2, 9)}`
const ago = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()

const TICKETS: MockTicket[] = [
  {
    id: 'tk_2470', ref: 'SV-2470', topic: 'order_problem', name: 'Adaeze Okafor', contact: 'adaeze@example.com', status: 'waiting_on_you',
    createdAt: ago(30), lastMessageAt: ago(2), assigneeId: 'adm_1', assigneeName: 'Tola', unread: true,
    notes: [{ id: 'n1', adminName: 'Tola', body: 'Looks like the QR token was regenerated on Monday.', createdAt: ago(3) }],
    messages: [
      { id: mid(), authorKind: 'user', authorName: 'Adaeze Okafor', body: 'The QR code on Table 4 shows a page not found screen.', attachments: [], createdAt: ago(30) },
      { id: mid(), authorKind: 'admin', authorName: 'Tola', body: 'Thanks for flagging — could you re-print the QR code from Tables & QR? It was regenerated on Monday.', attachments: [], createdAt: ago(2) },
    ],
  },
  {
    id: 'tk_2468', ref: 'SV-2468', topic: 'billing', name: 'Adaeze Okafor', contact: 'adaeze@example.com', status: 'resolved',
    createdAt: ago(120), lastMessageAt: ago(100), assigneeId: '', assigneeName: '', unread: false, notes: [],
    messages: [
      { id: mid(), authorKind: 'user', authorName: 'Adaeze Okafor', body: 'Can I change my plan mid-month?', attachments: [], createdAt: ago(120) },
      { id: mid(), authorKind: 'admin', authorName: 'Tola', body: 'Yes — Settings › Plan. The change is pro-rated.', attachments: [], createdAt: ago(100) },
    ],
  },
]

const THREAD_AUTHOR = 'Adaeze Okafor'

function ticketView(t: MockTicket) {
  const last = t.messages[t.messages.length - 1]
  const first = (t.messages[0]?.body ?? '').split('\n')[0] ?? ''
  return {
    id: t.id, ref: t.ref, topic: t.topic, subject: first.slice(0, 90), status: t.status, preview: (last?.body ?? '').slice(0, 90),
    lastAuthor: last?.authorKind ?? 'user', unread: t.unread, createdAt: t.createdAt, lastMessageAt: t.lastMessageAt,
  }
}
const adminTicket = (t: MockTicket) => ({
  ...ticketView(t), unread: false, name: t.name, contact: t.contact, sourceApp: 'owner',
  ...(t.assigneeId ? { assigneeId: t.assigneeId, assigneeName: t.assigneeName } : {}),
})
const find = (id: string) => TICKETS.find((t) => t.id === id)

registerMocks([
  {
    method: 'POST',
    pattern: '/support/requests',
    handler: ({ body }: MockContext): { ref: string; name: string; id: string } => {
      const b = (body ?? {}) as { name?: string; contact?: string; topic?: string; message?: string; attachments?: string[] }
      seq += 1
      const now = new Date().toISOString()
      const t: MockTicket = {
        id: `tk_${seq}`, ref: `SV-${seq}`, topic: b.topic ?? 'something_else', name: b.name ?? THREAD_AUTHOR, contact: b.contact ?? '', status: 'open',
        messages: [{ id: mid(), authorKind: 'user', authorName: b.name ?? THREAD_AUTHOR, body: b.message ?? '', attachments: b.attachments ?? [], createdAt: now }],
        notes: [], assigneeId: '', assigneeName: '', unread: false, createdAt: now, lastMessageAt: now,
      }
      TICKETS.unshift(t)
      return { ref: t.ref, name: t.name, id: t.id }
    },
  },
  { method: 'GET', pattern: '/support/prefill', handler: () => ({ name: THREAD_AUTHOR, contact: 'adaeze@example.com' }) },
  { method: 'GET', pattern: '/support/unread', handler: () => ({ count: TICKETS.filter((t) => t.unread).length }) },
  { method: 'GET', pattern: '/support/tickets', handler: () => [...TICKETS].sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt)).map(ticketView) },
  {
    method: 'GET',
    pattern: '/support/tickets/:id',
    handler: ({ params }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      t.unread = false
      return { ticket: ticketView(t), messages: t.messages }
    },
  },
  {
    method: 'POST',
    pattern: '/support/tickets/:id/messages',
    handler: ({ params, body }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      const b = (body ?? {}) as { body?: string }
      t.messages.push({ id: mid(), authorKind: 'user', authorName: THREAD_AUTHOR, body: b.body ?? '', attachments: [], createdAt: new Date().toISOString() })
      t.status = 'open'
      t.lastMessageAt = new Date().toISOString()
      return { ticket: ticketView(t), messages: t.messages }
    },
  },
  {
    method: 'POST',
    pattern: '/support/tickets/:id/resolve',
    handler: ({ params }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      t.status = 'resolved'
      return { ticket: ticketView(t), messages: t.messages }
    },
  },
  {
    method: 'POST',
    pattern: '/support/tickets/:id/reopen',
    handler: ({ params }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      t.status = 'open'
      return { ticket: ticketView(t), messages: t.messages }
    },
  },

  // ---- the team inbox (admin) ----
  {
    method: 'GET',
    pattern: '/admin/support/tickets',
    handler: ({ path }: MockContext) => {
      const q = new URLSearchParams(path.split('?')[1] ?? '')
      const status = q.get('status')
      const assignee = q.get('assignee')
      const search = (q.get('q') ?? '').toLowerCase()
      const rows = TICKETS.filter((t) => {
        if (status && t.status !== status) return false
        if (assignee === 'unassigned' && t.assigneeId) return false
        if (assignee && assignee !== 'unassigned' && assignee !== 'all' && t.assigneeId !== assignee) return false
        if (search && !`${t.ref} ${t.name} ${t.contact} ${t.messages[0]?.body ?? ''}`.toLowerCase().includes(search)) return false
        return true
      })
      const counts: Record<string, number> = {}
      for (const t of TICKETS) counts[t.status] = (counts[t.status] ?? 0) + 1
      return { tickets: rows.map(adminTicket), counts }
    },
  },
  {
    method: 'GET',
    pattern: '/admin/support/tickets/:id',
    handler: ({ params }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      return { ticket: adminTicket(t), context: 'Error 404 · getservd.io/menu/x · Chrome on Mac', messages: t.messages, notes: t.notes }
    },
  },
  {
    method: 'POST',
    pattern: '/admin/support/tickets/:id/reply',
    handler: ({ params, body }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      t.messages.push({ id: mid(), authorKind: 'admin', authorName: 'Tola', body: (body as { body?: string } | null)?.body ?? '', attachments: [], createdAt: new Date().toISOString() })
      t.status = 'waiting_on_you'
      t.unread = true
      t.lastMessageAt = new Date().toISOString()
      return { ticket: adminTicket(t), context: '', messages: t.messages, notes: t.notes }
    },
  },
  {
    method: 'PATCH',
    pattern: '/admin/support/tickets/:id',
    handler: ({ params, body }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      const b = (body ?? {}) as { status?: MockTicket['status']; assigneeId?: string }
      if (b.status) t.status = b.status
      if (b.assigneeId !== undefined) {
        t.assigneeId = b.assigneeId
        t.assigneeName = b.assigneeId ? 'Tola' : ''
      }
      return { ticket: adminTicket(t), context: '', messages: t.messages, notes: t.notes }
    },
  },
  {
    method: 'POST',
    pattern: '/admin/support/tickets/:id/notes',
    handler: ({ params, body }: MockContext) => {
      const t = find(params.id ?? '')
      if (!t) throw mockError({ status: 404, code: 'SV-SUP-ERR-0010', message: 'We couldn’t find that conversation.' })
      t.notes.push({ id: mid(), adminName: 'Tola', body: (body as { body?: string } | null)?.body ?? '', createdAt: new Date().toISOString() })
      return { ticket: adminTicket(t), context: '', messages: t.messages, notes: t.notes }
    },
  },
])

// AI-Snap "Snap with your phone" (C-05): a session that reports the phone as connected with two photos once polled.
let polls = 0
registerMocks([
  {
    method: 'POST',
    pattern: '/owner/aisnap/phone-sessions',
    handler: (): { token: string; url: string; expiresIn: number; photos: string[]; connected: boolean } => {
      polls = 0
      return { token: 'mocktoken', url: 'https://app.getservd.io/snap/mocktoken', expiresIn: 600, photos: [], connected: false }
    },
  },
  {
    method: 'GET',
    pattern: '/owner/aisnap/phone-sessions/:token',
    handler: (): { token: string; url: string; expiresIn: number; photos: string[]; connected: boolean } => {
      polls += 1
      const photos = polls > 1 ? ['https://mock.blob/aisnap/a.jpg', 'https://mock.blob/aisnap/b.jpg'] : []
      return { token: 'mocktoken', url: '', expiresIn: 590, photos, connected: polls > 1 }
    },
  },
])
