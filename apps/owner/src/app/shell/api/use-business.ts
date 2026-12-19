import { useQuery } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { BranchView, BusinessView } from '../types/shell'

/** Query keys for the shell's business/branch reads — exported so settings mutations can invalidate. */
export const businessProfileKey = () => ['owner', 'business', 'profile'] as const
export const branchKey = (branchId: string) => ['owner', 'business', 'branch', branchId] as const

/** The owner's business profile — drives the restaurant switcher's name. Profile changes rarely. */
export function useBusinessProfile() {
  return useQuery({
    queryKey: businessProfileKey(),
    queryFn: () => apiClient.get<BusinessView>(EP.OWNER_BUSINESS_PROFILE),
    staleTime: 10 * 60 * 1000,
  })
}

/** A single branch (the owner's home branch) — the switcher's secondary line. */
export function useBranch(branchId: string | null | undefined) {
  return useQuery({
    queryKey: branchKey(branchId ?? ''),
    queryFn: () => apiClient.get<BranchView>(EP.OWNER_BUSINESS_BRANCH(branchId as string)),
    enabled: !!branchId,
    staleTime: 10 * 60 * 1000,
  })
}
