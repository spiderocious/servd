import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { BillingCycle, BillingView, CardSetupView, InvoiceView, PlanView } from '../types/billing'

export const billingKeys = {
  billing: () => ['owner', 'billing'] as const,
  invoices: () => ['owner', 'billing', 'invoices'] as const,
  plans: () => ['plans'] as const,
}

export function useBilling() {
  return useQuery({
    queryKey: billingKeys.billing(),
    queryFn: () => apiClient.get<BillingView>(EP.OWNER_BILLING),
    staleTime: 60 * 1000,
  })
}

export function useInvoices() {
  return useQuery({
    queryKey: billingKeys.invoices(),
    queryFn: () => apiClient.get<InvoiceView[]>(EP.OWNER_BILLING_INVOICES),
    staleTime: 2 * 60 * 1000,
  })
}

export function usePlans() {
  return useQuery({
    queryKey: billingKeys.plans(),
    queryFn: () => apiClient.get<PlanView[]>(EP.PLANS),
    staleTime: 10 * 60 * 1000,
  })
}

export function useChangePlan() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: { planCode: string; cycle: BillingCycle }) =>
      apiClient.post<BillingView>(EP.OWNER_BILLING_PLAN, body),
    onSuccess: (billing) => qc.setQueryData(billingKeys.billing(), billing),
  })
}

/** Low-frequency, high-stakes billing actions — all non-optimistic, write the fresh BillingView back. */
function useBillingAction<TBody>(run: (body: TBody) => Promise<BillingView>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: run,
    onSuccess: (billing) => qc.setQueryData(billingKeys.billing(), billing),
  })
}

export function usePauseBilling() {
  return useBillingAction((body: { months: number }) => apiClient.post<BillingView>(EP.OWNER_BILLING_PAUSE, body))
}

export function useCancelBilling() {
  return useBillingAction(() => apiClient.post<BillingView>(EP.OWNER_BILLING_CANCEL, {}))
}

export function useResumeBilling() {
  return useBillingAction(() => apiClient.post<BillingView>(EP.OWNER_BILLING_RESUME, {}))
}

/** Add-card: the dev mock tokenizes synchronously (authRef comes straight back) so we store it and
 * refresh billing; a real PSP returns no authRef here and we'd launch `hostedUrl` instead. */
export function useAddCard() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (email: string): Promise<{ launched: boolean }> => {
      const setup = await apiClient.post<CardSetupView>(EP.OWNER_BILLING_CARD_INITIATE, { email })
      if (setup.authRef) {
        const billing = await apiClient.post<BillingView>(EP.OWNER_BILLING_CARD, { authRef: setup.authRef })
        qc.setQueryData(billingKeys.billing(), billing)
        return { launched: false }
      }
      if (setup.hostedUrl && !setup.hostedUrl.startsWith('mock://')) {
        window.location.assign(setup.hostedUrl)
        return { launched: true }
      }
      return { launched: false }
    },
  })
}
