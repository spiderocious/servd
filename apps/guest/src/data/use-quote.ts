import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { CartLine } from './use-cart'
import type { QuoteView } from './types'

/** Taxes for the demo storefront (no backend): the Nigerian VAT rate the real quote also applies. */
export const DEMO_VAT_RATE = 0.075

/**
 * The basket's price preview — Subtotal / Taxes / Total from `POST /orders/:token/quote`, the SAME
 * pipeline that prices the order when it is placed, so the numbers shown never differ from what is
 * charged. Plain TanStack Query keyed by the basket's lines (it refetches when the basket changes and
 * keeps the previous numbers on screen while it does). The demo table has no backend, so it is skipped
 * there (the caller derives a local estimate).
 */
export function useQuote(tableToken: string | undefined, lines: CartLine[], enabled = true) {
  const body = lines.map((l) => ({
    itemId: l.itemId,
    variationId: l.variationId || undefined,
    sideIds: l.sideIds,
    qty: l.qty,
  }))
  return useQuery({
    queryKey: ['guest', 'quote', tableToken, JSON.stringify(body)] as const,
    queryFn: () => apiClient.post<QuoteView>(EP.GUEST_ORDER_QUOTE(tableToken ?? ''), { lines: body }, { skipAuth: true }),
    enabled: enabled && Boolean(tableToken) && lines.length > 0,
    staleTime: 30_000,
    placeholderData: keepPreviousData,
    retry: 1,
  })
}
