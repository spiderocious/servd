---
name: Switch
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: checked, type: boolean, default: undefined }
  - { name: onCheckedChange, type: "(checked: boolean) => void", default: undefined }
  - { name: id, type: string, default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: disabled, type: boolean, default: false }
  - { name: aria-label, type: string, default: undefined }
states: [off, on, focus-visible, disabled, with-label]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-border-subtle
  - --color-border-focus
  - --color-text-primary
---

## What it is

A toggle switch (`role="switch"`, `aria-checked`). Controlled: pass `checked` and
`onCheckedChange`. A 36×20 track with a sliding 14px knob. The click `stopPropagation`s so a switch
placed inside a clickable row/card doesn't also trigger the row. Provide `label` (renders a
clickable label beside it) or an `aria-label` for a bare switch.

## When to use / not use

- **Use** for an instant on/off setting (visibility, availability, feature flag in settings).
- **Use** `Checkbox` for form selection that submits with a form; `Switch` for immediate toggles.
- **Always** give a `label` or `aria-label` — a bare switch with neither is inaccessible.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | `boolean` | — | Controlled state (required). |
| `onCheckedChange` | `(checked: boolean) => void` | — | Receives the next state (required). |
| `label` | `string` | — | Trailing clickable label; omit for a bare switch + `aria-label`. |
| `id` | `string` | — | Links the `label` to the control. |
| `disabled` | `boolean` | `false` | 50% opacity, not-allowed. |
| `aria-label` | `string` | — | Used when there is no visible `label`. |

## States

`off` (border track) · `on` (brand track, knob slid right) · `focus-visible` (2px ring) ·
`disabled` · `with-label`.

## Examples

```tsx
import { Switch } from '@servd/ui'

// frontend/src/features/owner/screen/settings/taxes-tab.tsx
<Switch checked={showOnReceipt} onCheckedChange={setShowOnReceipt} aria-label="Show on receipts" />

// frontend/src/features/kitchen/components/size-toggle-drawer.tsx (inside a clickable row)
<Switch checked={dish.available} onCheckedChange={onToggleWhole} aria-label={`Toggle ${dish.name}`} />
```

Call sites: owner taxes settings, kitchen size-toggle drawer (both bare + `aria-label`, inside rows).

## Do / Don't

- ✅ `<Switch checked={on} onCheckedChange={setOn} aria-label="…" />`
- ✅ `<Switch checked={on} onCheckedChange={setOn} id="x" label="Show on receipts" />`
- ❌ a bare `<Switch>` with no `label` and no `aria-label`.
