import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP, sseClient, tokenStore } from '@servd/api'
import type { SupportStatus } from '@servd/ui'

export interface SupportTicket {
  id: string
  ref: string
  topic: string
  subject: string
  status: SupportStatus
  preview: string
  lastAuthor: 'user' | 'admin'
  unread: boolean
  createdAt: string
  lastMessageAt: string
}

export interface SupportMessage {
  id: string
  authorKind: 'user' | 'admin'
  authorName: string
  body: string
  attachments: string[]
  createdAt: string
}

export interface SupportThreadData {
  ticket: SupportTicket
  messages: SupportMessage[]
}

export const supportKeys = {
  tickets: () => ['support', 'tickets'] as const,
  thread: (id: string) => ['support', 'thread', id] as const,
  unread: () => ['support', 'unread'] as const,
  prefill: () => ['support', 'prefill'] as const,
}

/** The signed-in user's own conversations (never anyone else's — the server scopes by user). */
export function useSupportTickets(enabled: boolean) {
  return useQuery({
    queryKey: supportKeys.tickets(),
    queryFn: () => apiClient.get<SupportTicket[]>(EP.SUPPORT_TICKETS),
    enabled,
    staleTime: 15 * 1000,
  })
}

export function useSupportThread(id: string | null) {
  return useQuery({
    queryKey: supportKeys.thread(id ?? ''),
    queryFn: () => apiClient.get<SupportThreadData>(EP.SUPPORT_TICKET(id as string)),
    enabled: !!id,
    staleTime: 0,
  })
}

export function useSupportPrefill(enabled: boolean) {
  return useQuery({
    queryKey: supportKeys.prefill(),
    queryFn: () => apiClient.get<{ name: string; contact: string }>(EP.SUPPORT_PREFILL),
    enabled,
    staleTime: 10 * 60 * 1000,
  })
}

/** How many of my conversations have a team reply I haven't read — the badge on every Help & support entry. A slow
 * poll is the safety net; the live event (below) makes it instant. */
export function useSupportUnread(): number {
  const signedIn = tokenStore.getAccessToken() !== null
  const q = useQuery({
    queryKey: supportKeys.unread(),
    queryFn: () => apiClient.get<{ count: number }>(EP.SUPPORT_UNREAD),
    enabled: signedIn,
    refetchInterval: 60 * 1000,
    staleTime: 15 * 1000,
  })
  return q.data?.count ?? 0
}

/** Live: a team reply raises the badge and refreshes the list/thread without a reload (SSE `support.ticket.reply`). */
export function useSupportLive(enabled: boolean) {
  const qc = useQueryClient()
  useEffect(() => {
    if (!enabled) return
    return sseClient.subscribe('support.ticket.reply', () => {
      void qc.invalidateQueries({ queryKey: ['support'] })
    })
  }, [enabled, qc])
}

export function useSendSupportMessage(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: string) => apiClient.post<SupportThreadData>(EP.SUPPORT_TICKET_MESSAGES(id), { body }),
    onSuccess: (data) => {
      qc.setQueryData(supportKeys.thread(id), data)
      void qc.invalidateQueries({ queryKey: supportKeys.tickets() })
    },
  })
}

export function useSetSupportResolved(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (resolved: boolean) =>
      apiClient.post<SupportThreadData>(resolved ? EP.SUPPORT_TICKET_RESOLVE(id) : EP.SUPPORT_TICKET_REOPEN(id), {}),
    onSuccess: (data) => {
      qc.setQueryData(supportKeys.thread(id), data)
      void qc.invalidateQueries({ queryKey: supportKeys.tickets() })
    },
  })
}
