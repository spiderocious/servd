---
name: Spinner
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: size, type: "'sm' | 'md' | 'lg'", default: "md" }
states: [default]
depends_on: []
tokens:
  - --color-brand-primary
---

## What it is

The loading indicator — a spinning brand glyph with `role="status"` and an sr-only "Loading…" for
screen readers. Three sizes (16 / 24 / 32px). Wrap it in `Center` to center it in a region.

## When to use / not use

- **Use** while a query/action is in flight and the content isn't ready.
- **Use** `Skeleton` when you can show the *shape* of the content that's loading (prefer it for lists/cards).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | 16 / 24 / 32px glyph. |

Plus native `<div>` attributes via `...rest`.

## States

`default` — a continuously spinning glyph.

## Examples

```tsx
import { Spinner, Center } from '@servd/ui'

<Center><Spinner size="lg" /></Center>
```

Call site: `design-system-screen.tsx` (sm/md/lg). Loading states across feature screens.

## Do / Don't

- ✅ `<Spinner />` for an in-flight action.
- ❌ a raw `<Loader2 className="animate-spin">` in a screen — use `Spinner` (keeps the a11y wiring).
