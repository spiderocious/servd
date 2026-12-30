---
name: Input
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Input Bottm Text" (1 variant · 1:1516) — figma-sync
since: 0.1.0
props:
  - { name: error, type: string, default: undefined }
  - { name: leftElement, type: ReactNode, default: undefined }
  - { name: rightElement, type: ReactNode, default: undefined }
states: [default, focus, error, disabled, with-left-element, with-right-element]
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

The single text input. Any native `<input>` type is supported via `...rest` (`type="email"`,
`type="password"`, …). `error` turns the border/ring red and wires `aria-invalid` +
`aria-describedby` to a `<id>-error` message. Optional `leftElement`/`rightElement` pin an icon or
affix inside the field. Pair with `FormField` for the label + error-text layout.

## When to use / not use

- **Use** for single-line text entry.
- **Use** `Textarea` for multi-line, `Select` for a fixed choice list.
- **Do not** render the error *message* here — pass `error` to drive the red state, and let
  `FormField` show the text (consistent inline-error placement).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `error` | `string` | — | Non-empty → red border/ring + aria wiring (needs `id` for `aria-describedby`). |
| `leftElement` | `ReactNode` | — | Pinned inside the left edge; adds `pl-10`. |
| `rightElement` | `ReactNode` | — | Pinned inside the right edge; adds `pr-10`. |

Plus every native `<input>` attribute (`type`, `placeholder`, `value`/`defaultValue`, `onChange`,
`disabled`, `maxLength`, `inputMode`, …) via `...rest`.

## States

`default` · `focus` (brand border + 1px ring) · `error` (negative border/ring) · `disabled`
(50% opacity) · `with-left-element` / `with-right-element` (padded for the affix).

## Examples

```tsx
import { Input } from '@servd/ui'

// frontend/src/features/design-system/screen/design-system-screen.tsx
<Input id="demo-email" type="email" placeholder="admin@restaurant.ng" />
<Input id="demo-err" type="email" defaultValue="bad-email" error="Invalid email address" />
```

Call sites: `design-system-screen.tsx` (plain + error). Form screens compose `Input` inside
`FormField`.

## Do / Don't

- ✅ `<Input type="email" error={emailError} id="email" />`
- ❌ `<input className="h-10 border rounded-lg px-3">` in a screen — use `Input`.
