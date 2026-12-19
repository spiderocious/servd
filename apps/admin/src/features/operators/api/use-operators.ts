import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'
import type { AdminView, CreateAdminReq, UpdateAdminReq } from '../../../api/types'

export const operatorKeys = {
  list: () => ['admin', 'operators'] as const,
}

export function useOperators() {
  return useQuery({
    queryKey: operatorKeys.list(),
    queryFn: () => apiClient.get<AdminView[]>(EP_ADMIN.OPERATORS),
    staleTime: 2 * 60 * 1000,
  })
}

export function useCreateOperator() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (req: CreateAdminReq) => apiClient.post<AdminView>(EP_ADMIN.OPERATORS, req),
    onSuccess: (created) => {
      qc.setQueryData<AdminView[]>(operatorKeys.list(), (prev) => [...(prev ?? []), created])
      toast(`Invited ${created.email}`, 'success')
    },
    onError: () => toast("Couldn't invite the operator", 'error'),
  })
}

export function useUpdateOperator() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: ({ id, req }: { id: string; req: UpdateAdminReq }) =>
      apiClient.patch<AdminView>(EP_ADMIN.OPERATOR(id), req),
    onSuccess: (updated) => {
      qc.setQueryData<AdminView[]>(operatorKeys.list(), (prev) =>
        (prev ?? []).map((o) => (o.id === updated.id ? updated : o)),
      )
      toast('Operator updated', 'success')
    },
    onError: () => toast("Couldn't update the operator", 'error'),
  })
}
