import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { StepPips } from '@servd/ui'
import { OnboardingHeader } from '../../../app/shell/onboarding-header'

interface WizardShellProps {
  step: number
  total: number
  children: ReactNode
}

/** A "Save and exit" pill for the wizard header. */
function SaveAndExit({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: '1px solid var(--color-border)',
        background: 'var(--color-panel)',
        borderRadius: 999,
        padding: '6px 12px',
        font: 'inherit',
        fontSize: 14,
        fontWeight: 500,
        cursor: 'pointer',
      }}
    >
      Save and exit
    </button>
  )
}

/**
 * The onboarding wizard shell for the mid sign-up steps (work, bank): the onboarding top bar with a
 * "Save and exit" action, then a **left-offset** 440px form column (Figma `6238:19883`: pl-140 pr-80
 * pt-80) with the `StepPips` indicator at the top. Steps 3/4 are offset, not centred (unlike steps
 * 1/2/5 which use `AuthShell`).
 */
export function WizardShell({ step, total, children }: Readonly<WizardShellProps>) {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-panel)', display: 'flex', flexDirection: 'column' }}>
      <OnboardingHeader action={<SaveAndExit onClick={() => navigate(ROUTES.PARTNER.LOGIN.absPath)} />} />
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', paddingTop: 80, paddingInline: 'clamp(20px, 6vw, 80px)' }}>
        <div style={{ width: 'clamp(360px, 30.5vw, 560px)', maxWidth: '100%' }}>
          <div style={{ marginBottom: 28 }}>
            <StepPips total={total} current={step} label={`Step ${step} of ${total}`} />
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
