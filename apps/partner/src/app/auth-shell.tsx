import type { ReactNode } from 'react'
import { OnboardingHeader } from './shell/onboarding-header'

interface AuthShellProps {
  children: ReactNode
  /** The header's trailing action (e.g. a "Log in" or "Become a partner" pill). */
  headerAction?: ReactNode
}

/**
 * The logged-out auth shell (login / sign-up steps 1–2): the onboarding top bar over a **centered**
 * 440px content column. Matches Figma 6238:17916 / 6238:19793 (650px centred column, 440 form, 80px
 * top pad).
 */
export function AuthShell({ children, headerAction }: Readonly<AuthShellProps>) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-panel)', display: 'flex', flexDirection: 'column' }}>
      <OnboardingHeader action={headerAction} />
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '80px 20px 40px' }}>
        {/* The form column holds the design's proportion of the width (440/1440 ≈ 30.5vw) so it does not
            shrink to a tiny island on a wide screen; clamped to sensible min/max. */}
        <div style={{ width: 'clamp(360px, 30.5vw, 560px)', maxWidth: '100%' }}>{children}</div>
      </main>
    </div>
  )
}
