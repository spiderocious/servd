---
name: Checkbox
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: label, type: ReactNode, default: undefined }
  - { name: error, type: string, default: undefined }
states: [unchecked, checked, focus-visible, error, disabled, with-label]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-strong
  - --color-brand-primary
  - --color-border-focus
  - --color-negative-fg
  - --color-text-primary
---

## What it is

A checkbox with a custom 16px box and a `Check` glyph. The real `<input type="checkbox">` is
visually hidden (`sr-only`) but fully functional and keyboard-focusable; it drives the visual box
via `peer-*`. The whole label row is clickable. `error` tints the box border negative.

## When to use / not use

- **Use** for a boolean selection that is part of a form (terms accepted, options selected).
- **Use** `Switch` for an immediate on/off setting that applies without a submit.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `ReactNode` | — | Clickable label beside the box. |
| `error` | `string` | — | Tints the box border negative. |

Plus native `<input>` attributes except `type` (`checked`/`defaultChecked`, `onChange`, `disabled`,
`name`, `required`, …) via `...rest`.

## States

`unchecked` · `checked` (brand fill + check) · `focus-visible` (ring via the hidden input) ·
`error` (negative border) · `disabled` (50% opacity) · `with-label`.

## Examples

```tsx
import { Checkbox } from '@servd/ui'

// frontend/src/features/design-system/screen/design-system-screen.tsx
<Checkbox id="demo-cb" label="I agree to the terms" defaultChecked />
```

Call site: `design-system-screen.tsx`.

## Do / Don't

- ✅ `<Checkbox id="terms" label="I agree" checked={ok} onChange={…} />`
- ❌ `<input type="checkbox" className="h-4 w-4 …">` in a screen — use `Checkbox`.
