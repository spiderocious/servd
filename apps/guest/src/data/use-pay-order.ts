import { useMutation } from '@tanstack/react-query'
import { apiClient, EP, launchPayment } from '@servd/api'
import { ApiError, parseMoneyAmount, resolveError } from '@servd/core'
import type { PaymentView } from './types'

/** Start payment for a placed order (`POST /orders/:token/pay`) and hand off to the payment provider. */
export function usePayOrder(tableToken: string | undefined, onError: (message: string) => void) {
  const mutation = useMutation({
    mutationFn: (ref: string) => apiClient.post<PaymentView>(EP.GUEST_ORDER_PAY(tableToken ?? ''), { ref }, { skipAuth: true }),
    onSuccess: (payment) =>
      launchPayment({
        ref: payment.ref,
        hostedUrl: payment.hostedUrl,
        amountMinor: Number(parseMoneyAmount(payment.amount.amount)),
        currencyCode: payment.amount.currencyCode,
      }),
    onError: (err) => onError(err instanceof ApiError ? resolveError(err).message : 'Could not start payment. Please try again.'),
  })
  return { pay: mutation.mutate, payingRef: mutation.isPending ? mutation.variables : null }
}
