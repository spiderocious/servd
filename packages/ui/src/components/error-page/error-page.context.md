---
name: ErrorPage
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin, accounts]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6122-19708
since: 0.4.0
props:
  - { name: variant, type: "'not-found' | 'error'", default: undefined }
  - { name: onPrimary, type: "() => void", default: undefined }
  - { name: onSecondary, type: "() => void", default: undefined }
  - { name: onContactSupport, type: "() => void", default: undefined }
  - { name: code, type: string, default: "SV-500" }
  - { name: occurredAt, type: Date, default: now }
  - { name: detail, type: ReactNode, default: undefined }
states: [not-found, error]
depends_on: [Button, Box, Center, Flex, Stack, Text, ServdMark]
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-brand
---

## What it is

The full-page state for a wrong link (**404 — "Page not found"**) and for a crash on our side
(**"Something went wrong"**), from Figma "Servd / Error state" (frames `6122:19708`, `6122:19521`).
Brand mark top-left, the art + copy + two pill buttons centred, a small reference footer.

## When to use

- `variant="not-found"` — mount on every app's catch-all route (`path="*"`). Primary = "Go to home",
  secondary = "Contact support".
- `variant="error"` — `ErrorBoundary`'s default fallback. Primary = "Try again", secondary = "Go to
  home"; the footer shows `Error SV-500 · <time> ·` plus a "Contact support" link.

It is self-contained (tokens + layout primitives, no context, no router) so it renders even when a
provider threw. Navigation and support are **callbacks** — wire them in the app.

## Example

```tsx
<ErrorPage variant="not-found" onPrimary={() => navigate(home)} onSecondary={openSupport} />
```
