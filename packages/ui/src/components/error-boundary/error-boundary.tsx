import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Text } from '../../primitives/text'
import { ErrorPage } from '../error-page'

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
  /** The default error screen's "Contact support" link. Omit for a mailto fallback. */
  onContactSupport?: () => void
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

    return <DefaultErrorScreen error={error} onContactSupport={this.props.onContactSupport} />
  }
}

/**
 * The built-in full-page fallback: the Figma "Something went wrong" page (`ErrorPage`). Self-contained
 * (no context), so it renders even when the thing that threw was a provider. "Try again" reloads the
 * document (the safe default after a render crash); "Go to home" returns to the app root. The error
 * message is shown only in dev.
 */
function DefaultErrorScreen({ error, onContactSupport }: { error: Error; onContactSupport: (() => void) | undefined }): ReactNode {
  const dev = isDev()
  return (
    <ErrorPage
      variant="error"
      onPrimary={() => window.location.reload()}
      onSecondary={() => window.location.assign('/')}
      onContactSupport={onContactSupport ?? (() => window.location.assign('mailto:team@getservd.io'))}
      detail={
        dev && error.message ? (
          <Text as="pre" size="xs" tone="text-muted" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
            {error.message}
          </Text>
        ) : undefined
      }
    />
  )
}
