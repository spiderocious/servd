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
          // Figma: the form column sits 80px below the 72px nav (≈152px from the viewport top). The old
          // 48px felt cramped — this matches the design's breathing room.
          paddingTop: 80,
          paddingBottom: 64,
          paddingInline: 24,
        }}
      >
        <Stack gap={6} style={{ width: '100%', maxWidth: 440 }}>
          {/* Title block: 30px/medium heading + a muted 2-line subtitle, matching the Figma Title frame. */}
          <Stack gap={2}>
            <Text as="h1" size="title" weight="semibold" style={{ letterSpacing: '-0.01em' }}>
              {title}
            </Text>
            <Text tone="text-muted" size="body-lg">{subtitle}</Text>
          </Stack>

          {children}

          {footer}
        </Stack>
      </Box>
    </Box>
  )
}
