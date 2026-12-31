import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  advanceOnboarding,
  completeOnboarding,
  createOnboardingBusiness,
  getOnboardingPlans,
  getOnboardingProgress,
  subscribeOnboarding,
} from '@servd/api'
import type { OnboardingBusiness, OnboardingComplete, OnboardingPlan, OnboardingProgress, OnboardingStep } from '@servd/api'

/**
 * Onboarding wizard mutations/queries (sprint 021 F5/F6/F7). TanStack only. Every call carries the
 * short-lived identity token (the wizard runs before any business session). The server owns step
 * done-ness + the mandatory-checkout gate; the FE renders from `progress`.
 */

export const onboardingProgressKey = (businessId: string) => ['onboarding', 'progress', businessId] as const

export function useOnboardingProgress(identityToken: string, businessId: string | null) {
  return useQuery<OnboardingProgress>({
    queryKey: onboardingProgressKey(businessId ?? 'none'),
    queryFn: () => getOnboardingProgress(identityToken, businessId as string),
    enabled: Boolean(identityToken && businessId),
  })
}

export function useCreateBusiness() {
  return useMutation<
    OnboardingBusiness,
    unknown,
    {
      identityToken: string
      businessName: string
      type?: string
      state?: string
      lga?: string
      copyFromBusinessId?: string
      location?: string
      copyMenu?: boolean
      copyTables?: boolean
    }
  >({
    mutationFn: (input) => createOnboardingBusiness(input),
  })
}

export function useAdvanceStep() {
  const qc = useQueryClient()
  return useMutation<
    OnboardingProgress,
    unknown,
    { identityToken: string; businessId: string; step: OnboardingStep }
  >({
    mutationFn: (input) => advanceOnboarding(input),
    // Re-read the progress so the wizard moves to the next step (the server owns the cursor).
    onSuccess: (_data, vars) => {
      void qc.invalidateQueries({ queryKey: onboardingProgressKey(vars.businessId) })
    },
  })
}

export function useCompleteOnboarding() {
  return useMutation<OnboardingComplete, unknown, { identityToken: string; businessId: string }>({
    mutationFn: (input) => completeOnboarding(input),
  })
}

export const onboardingPlansKey = () => ['onboarding', 'plans'] as const

export function useOnboardingPlans(identityToken: string) {
  return useQuery<{ plans: OnboardingPlan[] }>({
    queryKey: onboardingPlansKey(),
    queryFn: () => getOnboardingPlans(identityToken),
    enabled: Boolean(identityToken),
    staleTime: 10 * 60 * 1000,
  })
}

export function useSubscribe() {
  const qc = useQueryClient()
  return useMutation<
    { hostedUrl: string; progress: OnboardingProgress },
    unknown,
    { identityToken: string; businessId: string; planCode: string; cycle: string; email: string }
  >({
    mutationFn: (input) => subscribeOnboarding(input),
    onSuccess: (_data, vars) => {
      void qc.invalidateQueries({ queryKey: onboardingProgressKey(vars.businessId) })
    },
  })
}
