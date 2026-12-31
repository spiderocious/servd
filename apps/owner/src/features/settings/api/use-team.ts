import { useMutation, useQueries, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { PermissionItem, RoleInput, RoleView, StaffInput, StaffPatch, StaffView } from '../types/team'

export const teamKeys = {
  roles: () => ['owner', 'roles'] as const,
  staff: () => ['owner', 'staff'] as const,
  permissions: () => ['owner', 'permissions'] as const,
}

/** Roles, staff and the permission catalogue together — every Staff/Roles screen needs ≥2 of 3. */
export function useTeam() {
  const [rolesQ, staffQ, permsQ] = useQueries({
    queries: [
      {
        queryKey: teamKeys.roles(),
        queryFn: () => apiClient.get<RoleView[]>(EP.OWNER_ROLES),
        staleTime: 2 * 60 * 1000,
      },
      {
        queryKey: teamKeys.staff(),
        queryFn: () => apiClient.get<StaffView[]>(EP.OWNER_STAFF),
        staleTime: 60 * 1000,
      },
      {
        queryKey: teamKeys.permissions(),
        queryFn: () => apiClient.get<{ permissions: PermissionItem[] }>(EP.OWNER_PERMISSIONS),
        staleTime: 30 * 60 * 1000,
      },
    ],
  })
  return {
    roles: rolesQ.data ?? [],
    staff: staffQ.data ?? [],
    permissions: permsQ.data?.permissions ?? [],
    isLoading: rolesQ.isLoading || staffQ.isLoading || permsQ.isLoading,
    isError: rolesQ.isError || staffQ.isError || permsQ.isError,
    refetch: () => {
      void rolesQ.refetch()
      void staffQ.refetch()
      void permsQ.refetch()
    },
  }
}

export function useRole(roleId: string | undefined) {
  const { roles, isLoading, isError, refetch } = useTeam()
  return { role: roles.find((r) => r.id === roleId) ?? null, roles, isLoading, isError, refetch }
}

export function useCreateRole() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: RoleInput) => apiClient.post<RoleView>(EP.OWNER_ROLES, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.roles() }),
  })
}

export function useUpdateRole(roleId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: RoleInput) => apiClient.patch<RoleView>(EP.OWNER_ROLE(roleId), input),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.roles() }),
  })
}

/** Put a built-in role back to its default permissions (sprint 022 D22-14). */
export function useResetRole(roleId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post<RoleView>(EP.OWNER_ROLE_RESET(roleId), {}),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.roles() }),
  })
}

export function useCreateStaff() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: StaffInput) => apiClient.post<StaffView>(EP.OWNER_STAFF, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.staff() }),
  })
}

/** Update a staff member: change their role (`roleId`) or toggle access (`active`). The backend
 * PATCH /owner/staff/:id honors both; a disabled member keeps their row + role but can't sign in. */
export function useUpdateStaff() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: StaffPatch }) =>
      apiClient.patch<StaffView>(EP.OWNER_STAFF_MEMBER(id), patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.staff() }),
  })
}

/** Remove a staff member (hard delete). Their existing access token stays valid until it expires
 * (≤15 min, JWT no-revoke v1), but they can't sign in again. */
export function useRemoveStaff() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete<void>(EP.OWNER_STAFF_MEMBER(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: teamKeys.staff() }),
  })
}
