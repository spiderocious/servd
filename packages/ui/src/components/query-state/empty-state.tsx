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
  /** Minimum height of the centred block. Default 240. */
  minHeight?: number | string
}

/**
 * EmptyState — the "there is genuinely no data here yet" block, kept DISTINCT from `ErrorState` so a
 * successful-but-empty result never reads the same as a load failure (the exact confusion behind the
 * prod bug, where a failed fetch rendered the table's "No tables yet" empty copy). Use it on the empty
 * arm of `QueryState`, or directly. An EmptyState is a normal, non-alarming state; an ErrorState is a
 * problem with a Retry.
 */
export function EmptyState({
  title,
  message,
  icon,
  action,
  minHeight = 240,
}: Readonly<EmptyStateProps>): ReactNode {
  return (
    <Center as="section" style={{ minHeight }}>
      <Stack gap={4} align="center">
        {icon && (
          <Box
            className="bg-page text-text-muted"
            style={{
              width: 56,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 14,
            }}
          >
            {icon}
          </Box>
        )}
        <Stack gap={1} align="center">
          <Text as="h2" size="lg" weight="semibold">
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
    </Center>
  )
}
