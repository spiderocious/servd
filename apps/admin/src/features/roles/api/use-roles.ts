import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { useToast } from '@servd/ui'
import { EP_ADMIN } from '../../../api/endpoints'

/** One operator role (sprint 022 D22-26): editable like a restaurant role; the four built-ins can be reset. */
export interface OperatorRole {
  key: string
  name: string
  permissions: string[]
  builtin: boolean
}

export interface OperatorRoleInput {
  name: string
  permissions: string[]
}

export const roleKeys = { list: () => ['admin', 'roles'] as const }

export function useOperatorRoles() {
  return useQuery({
    queryKey: roleKeys.list(),
    queryFn: () => apiClient.get<OperatorRole[]>(EP_ADMIN.ROLES),
    staleTime: 60 * 1000,
  })
}

export function useSaveOperatorRole() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: ({ key, input }: { key: string | null; input: OperatorRoleInput }) =>
      key ? apiClient.patch<OperatorRole>(EP_ADMIN.ROLE(key), input) : apiClient.post<OperatorRole>(EP_ADMIN.ROLES, input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: roleKeys.list() })
      toast('Role saved', 'success')
    },
    onError: () => toast("Couldn't save the role. You can only give permissions you hold yourself.", 'error'),
  })
}

export function useResetOperatorRole() {
  const qc = useQueryClient()
  const { toast } = useToast()
  return useMutation({
    mutationFn: (key: string) => apiClient.post<OperatorRole>(EP_ADMIN.ROLE_RESET(key), {}),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: roleKeys.list() })
      toast('Back to the default permissions', 'success')
    },
    onError: () => toast("Couldn't reset the role", 'error'),
  })
}
