import type { ReactNode } from 'react'
import { Box, Row, Stack, Text } from '@servd/ui'
import { Check, Sparkles } from '@icons'

/**
 * One "how do you want to add dishes?" choice card on the Create-a-menu screen (Figma 2187:14638 /
 * 2187:14646). A 64px badge icon tile, a title (with an optional "Free this month" pill), a muted
 * description, and a trailing selection indicator.
 *
 * Selection, not navigation (note-2 #25): clicking a card SELECTS the method (brand ring + filled
 * check); it no longer redirects on its own. The screen's "Proceed" button navigates. `selected`
 * drives the chosen state; `role="radio"` + `aria-checked` make the two cards an accessible radio group.
 *
 * App-local widget: it owns presentational inline styles (the 2px brand ring, the tinted tile) that
 * have no shared-component home yet, and the screen-lint bans Tailwind classNames in features.
 */
export function MethodOption({
  icon,
  title,
  description,
  badge,
  selected = false,
  onClick,
}: {
  icon: ReactNode
  title: string
  description: string
  badge?: string
  selected?: boolean
  onClick: () => void
}) {
  return (
    <Box
      as="button"
      role="radio"
      aria-checked={selected}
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
        background: selected ? 'var(--color-badge-bg)' : 'var(--color-panel-bg)',
        border: selected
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
      {/* Selection indicator: a filled brand check when chosen, an empty ring otherwise. */}
      <Box
        aria-hidden="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          width: 24,
          height: 24,
          borderRadius: 999,
          background: selected ? 'var(--color-brand)' : 'transparent',
          border: selected ? '2px solid var(--color-brand)' : '2px solid var(--color-border)',
          // On-brand foreground for the check — the primary Button uses text-white on bg-brand.
          color: '#fff',
        }}
      >
        {selected ? <Check size={14} /> : null}
      </Box>
    </Box>
  )
}
