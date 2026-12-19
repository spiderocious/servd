import type { ReactNode } from 'react'
import { Center, ServdMark, Stack, Text } from '@servd/ui'
import { Surface } from '../../../widgets/surface'

/**
 * The centered card the admin auth screens render inside (login + verify). Full-viewport, a single
 * panel with the Servd mark, a title/subtitle, and the form body. Composition only — no Tailwind.
 */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <Center as="main" style={{ minHeight: '100dvh', padding: 24, background: 'var(--color-page)' }}>
      <Stack gap={6} align="center" style={{ width: '100%', maxWidth: 400 }}>
        <Stack gap={4} align="center">
          <ServdMark size={40} />
          <Stack gap={2} align="center">
            <Text as="h1" size="lg" weight="semibold" align="center">
              {title}
            </Text>
            <Text tone="text-muted" align="center">
              {subtitle}
            </Text>
          </Stack>
        </Stack>
        <Surface padding={24} style={{ width: '100%', borderRadius: 16 }}>
          {children}
        </Surface>
        {footer ? (
          <Text size="body-sm" tone="text-muted" align="center">
            {footer}
          </Text>
        ) : null}
      </Stack>
    </Center>
  )
}
