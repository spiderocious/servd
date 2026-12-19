import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'
import type { FlagView, ProviderView, SetFlagReq, SwitchProviderReq } from '../../../api/types'

/* ── Config flags ── */

export const configKeys = {
  list: () => ['admin', 'config'] as const,
}

export function useConfig() {
  return useQuery({
    queryKey: configKeys.list(),
    queryFn: () => apiClient.get<FlagView[]>(EP_ADMIN.CONFIG),
    staleTime: 60 * 1000,
  })
}

export function useSetFlag() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: SetFlagReq) => apiClient.put<FlagView>(EP_ADMIN.CONFIG, req),
    onSuccess: (updated) => {
      qc.setQueryData<FlagView[]>(configKeys.list(), (prev) =>
        (prev ?? []).map((f) => (f.key === updated.key ? updated : f)),
      )
      toast('Flag updated', 'success')
    },
    onError: () => toast("Couldn't update the flag", 'error'),
  })
}

/* ── Providers ── */

export const providerKeys = {
  list: () => ['admin', 'providers'] as const,
}

export function useProviders() {
  return useQuery({
    queryKey: providerKeys.list(),
    queryFn: () => apiClient.get<ProviderView[]>(EP_ADMIN.PROVIDERS),
    staleTime: 60 * 1000,
  })
}

export function useSwitchProvider() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: SwitchProviderReq) => apiClient.put<ProviderView>(EP_ADMIN.PROVIDERS, req),
    onSuccess: (updated) => {
      qc.setQueryData<ProviderView[]>(providerKeys.list(), (prev) =>
        (prev ?? []).map((p) => (p.capability === updated.capability ? updated : p)),
      )
      toast(`${updated.capability} provider switched to ${updated.active}`, 'success')
    },
    onError: () => toast("Couldn't switch the provider", 'error'),
  })
}
