import type { AccessesView } from '@servd/core'
import { apiClient } from '../services/api-client'
import { EP } from '../constants/endpoints'

/**
 * Identity-only signup (sprint 021 F5): `POST /auth/signup/identity {email, name, code}` → the identity
 * + a short-lived identity token (and any accesses the identity already has). Business fields are gone —
 * the accounts app carries the token into the onboarding wizard. PUBLIC (no session yet) → skipAuth.
 */
export function signupIdentity(input: { email: string; name: string; phone?: string; code: string }): Promise<AccessesView> {
  return apiClient.post<AccessesView>(EP.AUTH_SIGNUP_IDENTITY, input, { skipAuth: true })
}

/**
 * Onboarding wizard client (sprint 021 F5/F6/F7). The flow runs under the short-lived IDENTITY token
 * (from /auth/accesses or signup), before any business session exists — so every call is PUBLIC
 * (skipAuth) and carries `identityToken` itself. The server authorizes each step by the token + the
 * identity's ownership of the business.
 */

export type OnboardingStep = 'profile' | 'location' | 'plan' | 'payout' | 'done'

export interface OnboardingProgress {
  businessId: string
  /** The restaurant name, for "Where is {name}?" on the location step. */
  businessName?: string
  /** The owner's (identity's) name, for "Hi {name}" on step 1. */
  ownerName?: string
  currentStep: OnboardingStep
  stepsDone: string[]
  canEnterApp: boolean
  completed: boolean
}

export interface OnboardingBusiness {
  businessId: string
  businessName: string
  businessSlug: string
  progress: OnboardingProgress
}

export interface OnboardingComplete {
  code: string
  target: 'owner'
}

/** POST /auth/onboarding/businesses — provision a new restaurant under the identity (first-run / add).
 * When `copyFromBusinessId` is set, it's an add-a-branch: the profile is copied from that restaurant, the
 * name is hyphenated with `location`, and menu/tables are deep-copied if `copyMenu`/`copyTables`. */
export function createOnboardingBusiness(input: {
  identityToken: string
  businessName: string
  type?: string
  state?: string
  lga?: string
  copyFromBusinessId?: string
  location?: string
  copyMenu?: boolean
  copyTables?: boolean
}): Promise<OnboardingBusiness> {
  return apiClient.post<OnboardingBusiness>(EP.ONBOARDING_BUSINESSES, input, { skipAuth: true })
}

/** GET /auth/onboarding/progress — resume state for a business. */
export function getOnboardingProgress(identityToken: string, businessId: string): Promise<OnboardingProgress> {
  const qs = new URLSearchParams({ identityToken, businessId }).toString()
  return apiClient.get<OnboardingProgress>(`${EP.ONBOARDING_PROGRESS}?${qs}`, { skipAuth: true })
}

/** POST /auth/onboarding/advance — mark a step done + move the cursor. */
export function advanceOnboarding(input: {
  identityToken: string
  businessId: string
  step: OnboardingStep
}): Promise<OnboardingProgress> {
  return apiClient.post<OnboardingProgress>(EP.ONBOARDING_ADVANCE, input, { skipAuth: true })
}

/** POST /auth/onboarding/complete — finalize (requires checkout done) + return the owner handoff code. */
export function completeOnboarding(input: { identityToken: string; businessId: string }): Promise<OnboardingComplete> {
  return apiClient.post<OnboardingComplete>(EP.ONBOARDING_COMPLETE, input, { skipAuth: true })
}

// --- F7 onboarding checkout (identity-token-scoped billing proxy) ---

export interface OnboardingPlan {
  code: string
  name: string
  currency: string
  prices: Record<string, number> // cycle → minor units
  limits: Record<string, number>
  features: Record<string, boolean>
}

/** GET /auth/onboarding/plans — the plan catalogue for the checkout step. */
export function getOnboardingPlans(identityToken: string): Promise<{ plans: OnboardingPlan[] }> {
  const qs = new URLSearchParams({ identityToken }).toString()
  return apiClient.get<{ plans: OnboardingPlan[] }>(`${EP.ONBOARDING_PLANS}?${qs}`, { skipAuth: true })
}

/** POST /auth/onboarding/subscribe — start the subscription (card up front, 1-month trial): creates the
 * pending_setup sub AND returns the hosted add-card URL, then clears the checkout gate. In dev the mock
 * tokenizes synchronously (hostedUrl may be a mock/empty); in prod the FE opens hostedUrl. */
export function subscribeOnboarding(input: { identityToken: string; businessId: string; planCode: string; cycle: string; email: string }): Promise<{ hostedUrl: string; progress: OnboardingProgress }> {
  return apiClient.post<{ hostedUrl: string; progress: OnboardingProgress }>(EP.ONBOARDING_SUBSCRIBE, input, { skipAuth: true })
}
