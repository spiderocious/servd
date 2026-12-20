import type { ReactNode } from 'react'
import { ApiError, resolveError } from '@servd/core'
import { AlertCircle, RefreshCw } from '@icons'
import { Button } from '../../primitives/button'
import { Center } from '../../primitives/layout/center'
import { Stack } from '../../primitives/layout/stack'
import { Box } from '../../primitives/layout/box'
import { Text } from '../../primitives/text'

export interface ErrorStateProps {
  /** The error that failed the query. An `ApiError` gets its resolved message; anything else (a raw
   * network/CORS failure) falls back to a generic connection message. */
  error?: unknown
  /** Retry handler — wire to `query.refetch`. When omitted, no retry button renders. */
  onRetry?: () => void
  /** Override the headline. Default "Couldn't load this". */
  title?: string
  /** Override the body message. Default derives from `error`. */
  message?: string
  /** Retry button label. Default "Try again". */
  retryLabel?: string
  /** Minimum height of the centred block. Default 240. */
  minHeight?: number | string
}

/** Honest message for any error: an ApiError's resolved copy, else a generic connection failure. */
function messageFor(error: unknown): string {
  if (error instanceof ApiError) return resolveError(error).message
  return "Couldn't reach the server. Check your connection and try again."
}

/**
 * ErrorState — the inline "this failed to load" block a screen shows when a query errors, with an
 * optional Retry. It's the per-screen half of the resilient-UI story (the global `QueryCache.onError`
 * toast is the backstop; this is the in-place affordance so the screen itself isn't blank or — worse —
 * showing an empty state that reads as "you have no data"). Centres an icon, a headline, the resolved
 * message, and a Retry button. Pair with `QueryState` (which renders this on the error arm) or use
 * directly where a screen hand-rolls its branches.
 */
export function ErrorState({
  error,
  onRetry,
  title = "Couldn't load this",
  message,
  retryLabel = 'Try again',
  minHeight = 240,
}: Readonly<ErrorStateProps>): ReactNode {
  return (
    <Center as="section" style={{ minHeight }}>
      <Stack gap={4} align="center">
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
          <AlertCircle size={24} aria-hidden="true" />
        </Box>
        <Stack gap={1} align="center">
          <Text as="h2" size="lg" weight="semibold">
            {title}
          </Text>
          <Text tone="text-muted" align="center">
            {message ?? messageFor(error)}
          </Text>
        </Stack>
        {onRetry && (
          <Button variant="secondary" leftIcon={<RefreshCw size={16} />} onClick={onRetry}>
            {retryLabel}
          </Button>
        )}
      </Stack>
    </Center>
  )
}
