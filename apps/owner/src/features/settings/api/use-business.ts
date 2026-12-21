import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import type { BranchView, BusinessView, ProfileInput, SettingsView } from '../types/settings'
import { mergePrefs, type OwnerPrefs } from '../parts/preferences'

export const businessKeys = {
  profile: () => ['owner', 'business', 'profile'] as const,
  branches: () => ['owner', 'business', 'branches'] as const,
  settings: () => ['owner', 'business', 'settings'] as const,
}

export function useBusinessProfile() {
  return useQuery({
    queryKey: businessKeys.profile(),
    queryFn: () => apiClient.get<BusinessView>(EP.OWNER_BUSINESS_PROFILE),
    staleTime: 5 * 60 * 1000,
  })
}

export function useBranches() {
  return useQuery({
    queryKey: businessKeys.branches(),
    queryFn: () => apiClient.get<BranchView[]>(EP.OWNER_BUSINESS_BRANCHES),
    staleTime: 5 * 60 * 1000,
  })
}

/** High-stakes-ish but low-frequency: non-optimistic, invalidate on success. */
export function useSaveProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: ProfileInput) => apiClient.patch<BusinessView>(EP.OWNER_BUSINESS_PROFILE, input),
    onSuccess: (business) => {
      qc.setQueryData(businessKeys.profile(), business)
      // A logo change flips the dashboard setup checklist's "logo" step, which is derived server-side
      // from the profile (GET /owner/onboarding). Invalidate that cross-feature query by its key so
      // the checklist re-ticks without a manual refresh. (Cross-feature coordination via query
      // invalidation is the sanctioned channel here — see rules; the key mirrors the dashboard's.)
      qc.invalidateQueries({ queryKey: ['owner', 'onboarding'] })
    },
  })
}

export function useSettings() {
  return useQuery({
    queryKey: businessKeys.settings(),
    queryFn: () => apiClient.get<SettingsView>(EP.OWNER_BUSINESS_SETTINGS),
    staleTime: 2 * 60 * 1000,
  })
}

export function useSaveSettings() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (settings: Record<string, unknown>) =>
      apiClient.put<SettingsView>(EP.OWNER_BUSINESS_SETTINGS, settings),
    onSuccess: (view) => {
      qc.setQueryData(businessKeys.settings(), view)
    },
  })
}

/**
 * The owner preferences object, defaults-merged so every key is present. The three settings tabs
 * (Preferences, Security's register toggles, Taxes' tax-display) all bind this ONE flat object.
 *
 * `prefs` is always a complete OwnerPrefs. `savePatch` merges a partial onto the *current* full
 * object and PUTs the whole thing — because the backend starts from defaults and drops unknown keys,
 * so a partial PUT would reset every untouched key. Callers never send a partial to the wire.
 */
export function usePreferences() {
  const settingsQ = useSettings()
  const save = useSaveSettings()
  const prefs = mergePrefs(settingsQ.data?.settings)

  function savePatch(
    patch: Partial<OwnerPrefs>,
    opts?: { onSuccess?: () => void; onError?: () => void },
  ) {
    const next = { ...prefs, ...patch } as unknown as Record<string, unknown>
    save.mutate(next, { onSuccess: () => opts?.onSuccess?.(), onError: () => opts?.onError?.() })
  }

  return {
    prefs,
    isLoading: settingsQ.isLoading,
    isSaving: save.isPending,
    savePatch,
  }
}
