---
name: Skeleton
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: height, type: "string | number", default: undefined }
  - { name: width, type: "string | number", default: undefined }
  - { name: rounded, type: "'sm' | 'md' | 'full'", default: "sm" }
states: [default]
depends_on: []
tokens:
  - --color-border-subtle
  - --radius-card
---

## What it is

A pulsing placeholder block for content that's still loading. Set `height`/`width` to match the
real element's footprint (so there's no layout shift) and `rounded` to match its corners. Compose
several to sketch the shape of a card or list row before data arrives.

## When to use / not use

- **Use** for list/card/row loading where the content's shape is known — it reads better than a spinner.
- **Use** `Spinner` for an indeterminate wait with no known shape (a button action, a full-page load).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `height` | `string \| number` | — | CSS length or px; applied via inline style. |
| `width` | `string \| number` | — | CSS length or px. |
| `rounded` | `'sm' \| 'md' \| 'full'` | `sm` | `sm` = 4px, `md` = card radius, `full` = circle/pill. |

Plus native `<div>` attributes via `...rest`.

## States

`default` — a pulsing block.

## Examples

```tsx
import { Skeleton, Stack } from '@servd/ui'

<Stack gap={2}>
  <Skeleton height={16} width="60%" />
  <Skeleton height={16} width="40%" />
  <Skeleton height={120} rounded="md" />
</Stack>
```

Call site: `design-system-screen.tsx` (rounded="md"). Loading states across screens.

## Do / Don't

- ✅ size it to the real element to avoid layout shift.
- ❌ a raw `<div className="animate-pulse bg-gray-200">` in a screen — use `Skeleton`.
