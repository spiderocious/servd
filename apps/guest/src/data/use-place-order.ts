import { useMutation } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { ApiError, resolveError } from '@servd/core'
import type { CartLine } from './use-cart'
import type { OrderView } from './types'

/** Place the basket as an order for this table (`POST /orders/:token`). The error is a ready message. */
export function usePlaceOrder(tableToken: string | undefined) {
  const mutation = useMutation({
    mutationFn: ({
      lines,
      note,
      guestName,
      guestPhone,
      guestEmail,
    }: {
      lines: CartLine[]
      note: string
      guestName?: string
      guestPhone?: string
      guestEmail?: string
    }) =>
      apiClient.post<OrderView>(
        EP.GUEST_ORDER(tableToken ?? ''),
        {
          lines: lines.map((l) => ({ itemId: l.itemId, variationId: l.variationId || undefined, sideIds: l.sideIds, qty: l.qty })),
          note: note || undefined,
          guestName: guestName || undefined,
          guestPhone: guestPhone || undefined,
          guestEmail: guestEmail || undefined,
        },
        { skipAuth: true },
      ),
  })
  const err = mutation.error
  const errorMessage = !err ? null : err instanceof ApiError ? resolveError(err).message : 'Could not send your order. Please try again.'
  return { place: mutation.mutateAsync, isPlacing: mutation.isPending, errorMessage, reset: mutation.reset }
}
