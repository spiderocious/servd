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
        background: 'var(--color-page)',
      }}
    >
      <AuthTopBar action={headerAction} />

      <Box
        as="main"
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 48,
          paddingBottom: 64,
          paddingInline: 16,
        }}
      >
        <Stack gap={5} style={{ width: '100%', maxWidth: 440 }}>
          <Stack gap={2}>
            <Text as="h1" size="2xl" weight="medium">
              {title}
            </Text>
            <Text tone="text-muted">{subtitle}</Text>
          </Stack>

          {children}

          {footer}
        </Stack>
      </Box>
    </Box>
  )
}
