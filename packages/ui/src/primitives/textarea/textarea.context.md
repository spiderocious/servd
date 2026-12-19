---
name: Textarea
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: error, type: string, default: undefined }
states: [default, focus, error, disabled]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-border-focus
  - --color-text-primary
  - --color-text-muted
  - --color-negative-fg
  - --radius-input
---

## What it is

The multi-line text input. Vertically resizable, 80px minimum height. `error` drives the red state
+ aria wiring, exactly like `Input`. Pair with `FormField` for the label/error layout.

## When to use / not use

- **Use** for free-form multi-line text (notes, descriptions, special requests).
- **Use** `Input` for single-line.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `error` | `string` | — | Red border/ring + aria wiring (needs `id`). |

Plus every native `<textarea>` attribute (`rows`, `placeholder`, `value`/`defaultValue`,
`onChange`, `disabled`, `maxLength`, …) via `...rest`.

## States

`default` · `focus` (brand border + ring) · `error` (negative) · `disabled`.

## Examples

```tsx
import { Textarea } from '@servd/ui'

// frontend/src/features/design-system/screen/design-system-screen.tsx
<Textarea id="demo-notes" placeholder="Any dietary requirements?" rows={3} />
```

Call site: `design-system-screen.tsx`.

## Do / Don't

- ✅ `<Textarea rows={3} placeholder="…" />`
- ❌ `<textarea className="min-h-20 border rounded-lg …">` in a screen — use `Textarea`.
