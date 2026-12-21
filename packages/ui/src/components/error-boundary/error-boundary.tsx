import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { AlertCircle, RefreshCw } from '@icons'
import { Button } from '../../primitives/button'
import { Box } from '../../primitives/layout/box'
import { Center } from '../../primitives/layout/center'
import { Stack } from '../../primitives/layout/stack'
import { Text } from '../../primitives/text'

export interface ErrorBoundaryProps {
  children: ReactNode
  /**
   * Custom fallback. A render function gets the caught error + a `reset` that clears the boundary and
   * re-renders `children` (use it for an in-place "Try again" when a remount can recover). A node is
   * rendered as-is. Omit for the built-in full-page error screen (a "Reload page" that reloads the
   * document — the safe default after a render crash).
   */
  fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode)
  /** Called when an error is caught — wire app-level logging/telemetry here. */
  onError?: (error: Error, info: ErrorInfo) => void
}

interface ErrorBoundaryState {
  error: Error | null
}

// Type `import.meta.env.DEV` (the @servd/ui tsconfig has no `vite/client` types). A global
// augmentation, so Vite still statically replaces the literal `import.meta.env.DEV` in the apps'
// dev/prod bundles; in the plain `tsc` dist build it is simply `undefined` → falsy (prod-safe default).
declare global {
  interface ImportMetaEnv {
    readonly DEV?: boolean
  }
  interface ImportMeta {
    readonly env?: ImportMetaEnv
  }
}

/** True in a Vite dev build; false in the built library and in production. */
function isDev(): boolean {
  return Boolean(import.meta.env?.DEV)
}

/**
 * ErrorBoundary — the one React error boundary for the Servd apps. A render-time throw anywhere below
 * it is caught here and replaced with a readable error screen, instead of React unmounting the whole
 * tree to a blank white page. Each app wraps its root in one so a single buggy screen never takes the
 * app down; pair it with `QueryState`/`ErrorState` (which handle *data* errors) — this is the backstop
 * for *render* errors a query boundary can't see.
 *
 * It must be a class: `getDerivedStateFromError` / `componentDidCatch` have no hooks equivalent. The
 * default fallback is self-contained (no context required), so it still renders even if a provider
 * above the app content is what threw.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // Surface it for logging; never swallow silently. App-level telemetry hooks in via `onError`.
    this.props.onError?.(error, info)
    if (isDev()) {
      console.error('[ErrorBoundary] Uncaught render error:', error, info.componentStack)
    }
  }

  reset = (): void => {
    this.setState({ error: null })
  }

  override render(): ReactNode {
    const { error } = this.state
    if (error === null) return this.props.children

    const { fallback } = this.props
    if (typeof fallback === 'function') return fallback(error, this.reset)
    if (fallback !== undefined) return fallback

    return <DefaultErrorScreen error={error} />
  }
}

/**
 * The built-in full-page fallback: a centered error screen with a reload action. Self-contained (uses
 * only tokens + layout primitives, no context), so it renders even when the thing that threw was a
 * provider. Shows the error message only in dev — users get a calm, generic line.
 */
function DefaultErrorScreen({ error }: { error: Error }): ReactNode {
  const dev = isDev()
  return (
    <Center as="main" style={{ minHeight: '100dvh', paddingInline: 24 }}>
      <Stack gap={4} align="center" style={{ maxWidth: 420 }}>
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
          <Text as="h1" size="lg" weight="semibold" align="center">
            Something went wrong
          </Text>
          <Text tone="text-muted" align="center">
            An unexpected error stopped this page from loading. Reloading usually fixes it.
          </Text>
        </Stack>
        {dev && error.message && (
          <Box
            bg="page"
            border="border"
            radius="card"
            style={{ maxWidth: '100%', overflowX: 'auto', paddingInline: 12, paddingBlock: 8 }}
          >
            <Text as="pre" size="xs" tone="text-muted" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
              {error.message}
            </Text>
          </Box>
        )}
        <Button variant="primary" leftIcon={<RefreshCw size={16} />} onClick={() => window.location.reload()}>
          Reload page
        </Button>
      </Stack>
    </Center>
  )
}
