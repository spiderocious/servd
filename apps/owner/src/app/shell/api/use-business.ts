import { useQuery } from '@tanstack/react-query'
import { apiClient, EP, myAccesses } from '@servd/api'
import type { BranchView, BusinessView } from '../types/shell'

/** Query keys for the shell's business/branch reads — exported so settings mutations can invalidate. */
export const businessProfileKey = () => ['owner', 'business', 'profile'] as const
export const branchesKey = () => ['owner', 'business', 'branches'] as const

/** The owner's business profile — drives the restaurant switcher's name. Profile changes rarely. */
export function useBusinessProfile() {
  return useQuery({
    queryKey: businessProfileKey(),
    queryFn: () => apiClient.get<BusinessView>(EP.OWNER_BUSINESS_PROFILE),
    staleTime: 10 * 60 * 1000,
  })
}

/**
 * A single branch (the owner's home branch) — the switcher's secondary line.
 *
 * Resolves from the branches LIST (`GET /owner/business/branches`, which 200s) and finds the match by
 * id, rather than the by-id route `GET /owner/business/branches/:id` the backend never implemented —
 * that 404'd on every load and leaked a raw "Not found." error into Reports/Billing/Roles (O06/O11).
 * The list carries the full `BranchView` (incl. `state`), so the switcher's secondary line is
 * unchanged, and there's no error to surface when the branch simply isn't in the list.
 */
export function useBranch(branchId: string | null | undefined) {
  return useQuery({
    queryKey: branchesKey(),
    queryFn: () => apiClient.get<BranchView[]>(EP.OWNER_BUSINESS_BRANCHES),
    enabled: !!branchId,
    staleTime: 10 * 60 * 1000,
    select: (branches) => branches.find((b) => b.id === branchId) ?? null,
  })
}

/**
 * The signed-in identity's accesses (sprint 021 F8) — every restaurant/role they can open. Drives the
 * restaurant switcher's list so an owner of several restaurants can jump between them. Reads
 * `GET /auth/me/accesses` (session-authenticated; no OTP). Short-lived identity token in the response
 * lets a pick hand off to another app/origin via `authorize({ identityToken, businessId })`.
 */
export const myAccessesKey = () => ['auth', 'my-accesses'] as const

export function useMyAccesses() {
  return useQuery({
    queryKey: myAccessesKey(),
    queryFn: () => myAccesses(),
    staleTime: 2 * 60 * 1000,
  })
}
