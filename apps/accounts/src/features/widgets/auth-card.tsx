import type { ReactNode } from 'react'
import { Box, Stack, Text } from '@servd/ui'
import { AuthTopBar } from './auth-top-bar'

/**
 * The accounts auth page frame (login, verify, signup). A sticky top bar with the wordmark + theme
 * toggle (+ an optional header action, e.g. "Sign up"), then a left-aligned form column with a large
 * title/subtitle and the form body — the layout the old frontend `/onboarding/login` + `/sign-up`
 * used, so the new cross-app sign-in front door matches it. Composition only — no Tailwind.
 */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  headerAction,
}: {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Optional control in the top bar (e.g. a "Sign up" pill on login, "Sign in" on signup). */
  headerAction?: ReactNode
}) {
  return (
    <Box
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        // White content surface (Figma 6129:7422), not the greyish page bg.
        background: 'var(--color-panel-bg)',
      }}
    >
      <AuthTopBar action={headerAction} />

      <Box
        as="main"
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          // Top offset scales with the viewport so the form isn't pinned high on a tall screen.
          paddingTop: 'clamp(64px, 9vh, 128px)',
          paddingBottom: 64,
          paddingInline: 24,
        }}
      >
        {/* The form column fills the available width proportionally (≈34vw) so it does not shrink to a
            tiny island on a wide screen; the cap is generous (520px) to give the form room to breathe. */}
        <Stack gap={8} style={{ width: 'clamp(380px, 34vw, 520px)', maxWidth: '100%' }}>
          {/* Title block: a fluid heading that scales up on wider screens + a muted 2-line subtitle. */}
          <Stack gap={2}>
            <Text as="h1" weight="semibold" style={{ fontSize: 'clamp(30px, 2.6vw, 40px)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              {title}
            </Text>
            <Text tone="text-muted" size="body-lg" style={{ fontSize: 'clamp(15px, 1.15vw, 18px)', lineHeight: 1.5 }}>{subtitle}</Text>
          </Stack>

          {children}

          {footer}
        </Stack>
      </Box>
    </Box>
  )
}
