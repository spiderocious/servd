---
name: ErrorBoundary
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.3.4
props:
  - { name: children, type: ReactNode, default: undefined }
  - { name: fallback, type: "ReactNode | ((error: Error, reset: () => void) => ReactNode)", default: undefined }
  - { name: onContactSupport, type: "() => void", default: undefined }
  - { name: onError, type: "(error: Error, info: ErrorInfo) => void", default: undefined }
states: [default, error]
depends_on: [Button, Box, Center, Stack, Text]
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --radius-card
---

## What it is

The one React **error boundary** for the Servd apps. A render-time throw anywhere in its subtree is
caught and replaced with a readable error screen, instead of React unmounting the whole tree to a
blank white page. Each app wraps its root in one.

It is the **render-error** backstop. It is NOT for data errors — a failed fetch is handled by
`QueryState` / `ErrorState` (which show an in-place "Try again"). Error boundaries cannot catch errors
in event handlers, async code, or during SSR — only errors thrown while React renders.

## When to use / not use

- **Use** once per app at the root (wrap the router / app content) so a single buggy screen can't take
  the app down. Optionally wrap a risky sub-tree to scope the fallback to just that region.
- **Do not** use it for query/fetch failures — that's `QueryState` + `ErrorState`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | — | The protected subtree. |
| `fallback` | `ReactNode \| (error, reset) => ReactNode` | — | Custom fallback. A function gets the error + a `reset()` that clears the boundary and re-renders `children` (for an in-place retry). A node renders as-is. Omit for the built-in full-page "Reload page" screen. |
| `onError` | `(error, info) => void` | — | Called on catch — wire app telemetry/logging here. |

## States

`default` (renders `children`) · `error` (caught a throw → renders the fallback). The built-in fallback
centres an alert icon, a calm generic message, a **Reload page** button, and — in dev only — the error
message.

## Behavior

- Must be a class (`getDerivedStateFromError` + `componentDidCatch` have no hooks equivalent).
- The default fallback is **self-contained** (tokens + layout primitives only, no context), so it still
  renders when the thing that threw was a provider above the app content.
- `componentDidCatch` calls `onError` and, in dev, logs the error + component stack — never swallows it.

## Examples

```tsx
import { ErrorBoundary } from '@servd/ui'

// App root — built-in full-page fallback:
<ErrorBoundary>
  <AppProviders>
    <OwnerRouter />
  </AppProviders>
</ErrorBoundary>

// Scoped with an in-place retry:
<ErrorBoundary fallback={(error, reset) => <Panel error={error} onRetry={reset} />}>
  <RiskyWidget />
</ErrorBoundary>
```

## Do / Don't

- ✅ wrap each app's root in exactly one.
- ✅ use `QueryState`/`ErrorState` for data errors; this is only for render throws.
- ❌ don't rely on it to catch event-handler or async errors — it can't; handle those where they happen.
