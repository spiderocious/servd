import type { ReactNode } from 'react'
import { Box, Row, Stack, Text } from '@servd/ui'
import { ArrowRight, Sparkles } from '@icons'

/**
 * One "how do you want to add dishes?" choice card on the Create-a-menu screen (Figma 2187:14638 /
 * 2187:14646). A 64px badge icon tile, a title (with an optional "Free this month" pill), a muted
 * description, and a trailing arrow. `highlighted` draws the selected brand ring (AI Snap in Figma).
 *
 * App-local widget: it owns presentational inline styles (the 2px brand ring, the tinted tile) that
 * have no shared-component home yet, and the screen-lint bans Tailwind classNames in features.
 */
export function MethodOption({
  icon,
  title,
  description,
  badge,
  highlighted = false,
  onClick,
}: {
  icon: ReactNode
  title: string
  description: string
  badge?: string
  highlighted?: boolean
  onClick: () => void
}) {
  return (
    <Box
      as="button"
      onClick={onClick}
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: 18,
        padding: 18,
        borderRadius: 14,
        textAlign: 'left',
        cursor: 'pointer',
        background: highlighted ? 'var(--color-badge-bg)' : 'var(--color-panel-bg)',
        border: highlighted
          ? '2px solid var(--color-brand)'
          : '1px solid var(--color-border)',
      }}
    >
      <Box
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 64,
          height: 64,
          flexShrink: 0,
          borderRadius: 12,
          background: 'var(--color-badge-bg)',
          color: 'var(--color-brand)',
        }}
      >
        {icon}
      </Box>
      <Stack gap={1}>
        <Row gap={2} align="center">
          <Text size="base" weight="medium">
            {title}
          </Text>
          {badge ? (
            <Box
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                paddingInline: 8,
                paddingBlock: 2,
                borderRadius: 99,
                background: 'var(--color-badge-bg)',
                color: 'var(--color-brand)',
              }}
            >
              <Sparkles size={12} />
              <Text size="xs" weight="semibold">
                {badge}
              </Text>
            </Box>
          ) : null}
        </Row>
        <Text size="sm" tone="text-muted">
          {description}
        </Text>
      </Stack>
      <Box style={{ flexShrink: 0, color: 'var(--color-text-muted)' }}>
        <ArrowRight size={20} />
      </Box>
    </Box>
  )
}
