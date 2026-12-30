import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import type { SupportStatus } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'

export interface InboxTicket {
  id: string
  ref: string
  topic: string
  subject: string
  status: SupportStatus
  preview: string
  lastAuthor: 'user' | 'admin'
  createdAt: string
  lastMessageAt: string
  name: string
  contact: string
  sourceApp: string
  businessId?: string
  assigneeId?: string
  assigneeName?: string
}

export interface InboxMessage {
  id: string
  authorKind: 'user' | 'admin'
  authorName: string
  body: string
  attachments: string[]
  createdAt: string
}

export interface InboxNote {
  id: string
  adminName: string
  body: string
  createdAt: string
}

export interface InboxList {
  tickets: InboxTicket[]
  counts: Partial<Record<SupportStatus, number>>
}

export interface InboxDetail {
  ticket: InboxTicket
  context: string
  messages: InboxMessage[]
  notes: InboxNote[]
}

export interface InboxQuery {
  status: SupportStatus | ''
  assignee: string
  q: string
}

export const supportInboxKeys = {
  all: () => ['admin', 'support'] as const,
  list: (q: InboxQuery) => ['admin', 'support', 'list', q] as const,
  detail: (id: string) => ['admin', 'support', 'detail', id] as const,
}

/** The team inbox: every ticket, filterable by status / assignee / free text, with per-status counts. */
export function useInbox(q: InboxQuery) {
  return useQuery({
    queryKey: supportInboxKeys.list(q),
    queryFn: () => {
      const p = new URLSearchParams()
      if (q.status) p.set('status', q.status)
      if (q.assignee) p.set('assignee', q.assignee)
      if (q.q.trim()) p.set('q', q.q.trim())
      const qs = p.toString()
      return apiClient.get<InboxList>(qs ? `${EP_ADMIN.SUPPORT_TICKETS}?${qs}` : EP_ADMIN.SUPPORT_TICKETS)
    },
    placeholderData: keepPreviousData,
    refetchInterval: 30 * 1000,
    staleTime: 10 * 1000,
  })
}

export function useTicketDetail(id: string | undefined) {
  return useQuery({
    queryKey: supportInboxKeys.detail(id ?? ''),
    queryFn: () => apiClient.get<InboxDetail>(EP_ADMIN.SUPPORT_TICKET(id as string)),
    enabled: !!id,
    staleTime: 0,
  })
}

function useDetailMutation<V>(id: string, fn: (v: V) => Promise<InboxDetail | undefined>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (data) => {
      if (data) qc.setQueryData(supportInboxKeys.detail(id), data)
      void qc.invalidateQueries({ queryKey: ['admin', 'support', 'list'] })
    },
  })
}

export const useReply = (id: string) =>
  useDetailMutation<string>(id, (body) => apiClient.post<InboxDetail>(EP_ADMIN.SUPPORT_REPLY(id), { body }))

export const useAddNote = (id: string) =>
  useDetailMutation<string>(id, (body) => apiClient.post<InboxDetail>(EP_ADMIN.SUPPORT_NOTES(id), { body }))

export const useUpdateTicket = (id: string) =>
  useDetailMutation<{ status?: SupportStatus; assigneeId?: string }>(id, (patch) =>
    apiClient.patch<InboxDetail>(EP_ADMIN.SUPPORT_TICKET(id), patch),
  )
