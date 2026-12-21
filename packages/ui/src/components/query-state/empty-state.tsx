import type { ReactNode } from 'react'
import { Center } from '../../primitives/layout/center'
import { Stack } from '../../primitives/layout/stack'
import { Box } from '../../primitives/layout/box'
import { Text } from '../../primitives/text'

export interface EmptyStateProps {
  /** Headline, e.g. "No tables yet". */
  title: string
  /** Optional supporting line, e.g. "Add your first table to generate a QR code." */
  message?: ReactNode
  /** Optional leading glyph (an `@icons` element). */
  icon?: ReactNode
  /** Optional action (e.g. an "Add table" Button). */
  action?: ReactNode
  /** Minimum height of the centred block. Default 280. */
  minHeight?: number | string
  /**
   * Chrome around the centred block. `'card'` (default) draws an elevated bordered panel that fills
   * the space the real content would have taken — the standard look for a section/page empty. `'bare'`
   * drops the panel for empties that already sit *inside* a card (e.g. a chart slot), so you don't nest
   * a card in a card.
   */
  variant?: 'card' | 'bare'
}

/**
 * EmptyState — the "there is genuinely no data here yet" block, kept DISTINCT from `ErrorState` so a
 * successful-but-empty result never reads the same as a load failure (the exact confusion behind the
 * prod bug, where a failed fetch rendered the table's "No tables yet" empty copy). Use it on the empty
 * arm of `QueryState`, or directly. An EmptyState is a normal, non-alarming state; an ErrorState is a
 * problem with a Retry.
 *
 * By default it renders as an **elevated bordered card** that fills its slot and anchors the message
 * with a tinted icon badge — so an empty section reads as intentional design, not a stray line of grey
 * text floating in the middle of the screen. Pass `icon` and (where there's a next step) `action`.
 */
export function EmptyState({
  title,
  message,
  icon,
  action,
  minHeight = 280,
  variant = 'card',
}: Readonly<EmptyStateProps>): ReactNode {
  const inner = (
    <Stack gap={4} align="center" style={{ maxWidth: 360, paddingInline: 16 }}>
      {icon && (
        <Box
          className="bg-brand-muted text-brand"
          style={{
            width: 56,
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 16,
          }}
        >
          {icon}
        </Box>
      )}
      <Stack gap={1} align="center">
        <Text as="h2" size="lg" weight="semibold" align="center">
          {title}
        </Text>
        {message && (
          <Text tone="text-muted" align="center">
            {message}
          </Text>
        )}
      </Stack>
      {action}
    </Stack>
  )

  if (variant === 'bare') {
    return (
      <Center as="section" style={{ minHeight }}>
        {inner}
      </Center>
    )
  }

  return (
    <Box
      as="section"
      bg="panel"
      border="border"
      radius="card"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight }}
    >
      {inner}
    </Box>
  )
}
