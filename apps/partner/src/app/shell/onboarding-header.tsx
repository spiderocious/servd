import type { ReactNode } from 'react'
import { Row, ServdWordmark, Spacer, Text } from '@servd/ui'

interface OnboardingHeaderProps {
  /** The trailing action(s) — e.g. a "Log in" / "Become a partner" / "Save and exit" pill, or an avatar. */
  action?: ReactNode
  /** Show the "Need help? Contact support" link (default true). */
  help?: boolean
}

/**
 * The top bar shared by the logged-out auth screens and the onboarding wizard (Figma header, 72px tall,
 * bottom border): the Servd wordmark on the left, "Need help? Contact support", and a per-screen action
 * on the right.
 */
export function OnboardingHeader({ action, help = true }: Readonly<OnboardingHeaderProps>) {
  return (
    <div
      style={{
        height: 72,
        borderBottom: '1px solid var(--color-border)',
        padding: '0 clamp(20px, 5vw, 78px)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Row align="center" style={{ width: '100%' }}>
        <ServdWordmark height={24} title="Servd" />
        <Spacer grow />
        <Row align="center" gap={4}>
          {help ? (
            <Text size="sm">
              <Text as="span" size="sm" tone="text-muted">
                Need help?{' '}
              </Text>
              <a href="https://help.servd.app" style={{ color: 'var(--color-text-link)' }}>
                Contact support
              </a>
            </Text>
          ) : null}
          {action}
        </Row>
      </Row>
    </div>
  )
}
