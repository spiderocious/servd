import { describe, expect, it } from 'vitest'
import type { OnboardingView } from '../types/dashboard'
import { setupCardState } from './setup-card-state'

const view = (done: boolean[], dismissed = false): OnboardingView => ({
  steps: done.map((d, i) => ({ id: `s${i}`, done: d })),
  completedCount: done.filter(Boolean).length,
  total: done.length,
  dismissed,
})

describe('setupCardState', () => {
  it('is hidden before onboarding has loaded', () => {
    expect(setupCardState(undefined)).toBe('hidden')
  })
  it('shows the checklist while any step is open', () => {
    expect(setupCardState(view([true, false, true, true]))).toBe('steps')
    expect(setupCardState(view([false, false, false, false]))).toBe('steps')
  })
  it('shows the one-time all-set card when every step is done and not dismissed', () => {
    expect(setupCardState(view([true, true, true, true]))).toBe('all-set')
  })
  it('is hidden once dismissed, whatever the progress', () => {
    expect(setupCardState(view([true, true, true, true], true))).toBe('hidden')
    expect(setupCardState(view([true, false], true))).toBe('hidden')
  })
  it('is hidden when the backend returns no steps', () => {
    expect(setupCardState(view([]))).toBe('hidden')
  })
})
