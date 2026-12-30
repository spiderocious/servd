---
name: Select
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Select option" (2 variants · 4087:45654, 4087:45660) — figma-sync
since: 0.1.0
props:
  - { name: error, type: string, default: undefined }
  - { name: placeholder, type: string, default: undefined }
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

The native `<select>`, restyled to match the system: the native arrow is hidden and a custom
`ChevronDown` is drawn on the right. Options are passed as children. `placeholder` renders a
leading disabled `<option value="">`. `error` drives the red state + aria wiring.

## When to use / not use

- **Use** for a single choice from a short, fixed list.
- **Use** a custom listbox/menu component (future) for rich options; `Input` for free text.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `error` | `string` | — | Red border/ring + aria wiring (needs `id`). |
| `placeholder` | `string` | — | Leading disabled option shown when nothing is picked. |

Plus every native `<select>` attribute (`value`/`defaultValue`, `onChange`, `disabled`, `name`,
`required`, …) via `...rest`. Children are the `<option>`s.

## States

`default` · `focus` (brand border + ring) · `error` (negative) · `disabled`.

## Examples

```tsx
import { Select } from '@servd/ui'

// frontend/src/features/design-system/screen/design-system-screen.tsx
<Select id="demo-type" placeholder="Select type">
  <option value="quick-service">Quick service</option>
  <option value="fine-dining">Fine dining</option>
  <option value="casual">Casual dining</option>
</Select>
```

Call site: `design-system-screen.tsx` (placeholder + options).

## Do / Don't

- ✅ `<Select placeholder="Select type">…</Select>`
- ❌ `<select className="appearance-none h-10 …">` in a screen — use `Select`.
