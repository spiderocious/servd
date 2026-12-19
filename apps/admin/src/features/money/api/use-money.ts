import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'
import type { AdminPayoutRetryReq, AdminRefundReq } from '../../../api/types'

/**
 * Money-ops mutations. Both carry an Idempotency-Key (fresh per action) because they move money — a
 * retry of the same action must not double-charge. Toasts on success/failure.
 */

export function useIssueRefund() {
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: AdminRefundReq) =>
      apiClient.post(EP_ADMIN.MONEY_REFUND, req, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => toast('Refund issued', 'success'),
    onError: () => toast("Couldn't issue the refund", 'error'),
  })
}

export function useRetryPayout() {
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: AdminPayoutRetryReq) =>
      apiClient.post(EP_ADMIN.MONEY_PAYOUT_RETRY, req, { idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => toast('Payout retry queued', 'success'),
    onError: () => toast("Couldn't retry the payout", 'error'),
  })
}
