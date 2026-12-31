import type { OnboardingView } from '../types/dashboard'

/**
 * What the Home setup card should be doing for this onboarding snapshot (sprint 020 A-04):
 * - `steps`   — some step still open and the owner hasn't dismissed it: show the checklist.
 * - `all-set` — every step done and never dismissed: show the one-time "You're all set" card.
 * - `hidden`  — dismissed, or nothing to show: no card.
 */
export type SetupCardState = 'steps' | 'all-set' | 'hidden'

export function setupCardState(onboarding: OnboardingView | undefined): SetupCardState {
  if (!onboarding || onboarding.dismissed || onboarding.steps.length === 0) return 'hidden'
  return onboarding.steps.every((s) => s.done) ? 'all-set' : 'steps'
}
