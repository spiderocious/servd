---
name: ConfirmDialog
kind: component
status: stable
audience: [owner, waiter, kitchen, admin]
figma: TBD
since: 0.1.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: title, type: string, default: undefined }
  - { name: description, type: string, default: undefined }
  - { name: confirmLabel, type: string, default: "Confirm" }
  - { name: cancelLabel, type: string, default: "Cancel" }
  - { name: danger, type: boolean, default: false }
  - { name: loading, type: boolean, default: false }
  - { name: onConfirm, type: "() => void", default: undefined }
  - { name: onCancel, type: "() => void", default: undefined }
states: [default, danger, loading]
depends_on: [Button]
tokens:
  - --color-panel-bg
  - --color-text-primary
  - --color-text-muted
  - --radius-card
  - --radius-drawer
  - --shadow-2
---

## What it is

The one confirm surface for destructive / irreversible actions — a centered dialog on desktop, a
bottom sheet on mobile, with a title, description, and Cancel / Confirm buttons. Replaces
`window.confirm`. Closes on scrim click and Escape; locks page scroll while open.

## When to use / not use

- **Use** before anything destructive or irreversible (delete, cancel an order, end shift).
- For a general modal use `Modal`; for a side panel use `Drawer`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Mounts the dialog. |
| `title` | `string` | — | Headline (required). |
| `description` | `string` | — | Supporting copy. |
| `confirmLabel` / `cancelLabel` | `string` | `Confirm` / `Cancel` | Button labels. |
| `danger` | `boolean` | `false` | Confirm button uses the danger variant. |
| `loading` | `boolean` | `false` | Spinner on Confirm; disables both. |
| `onConfirm` / `onCancel` | `() => void` | — | Actions (Escape + scrim → cancel). |

## States

`default` · `danger` (red confirm) · `loading`.

## Examples

```tsx
import { ConfirmDialog } from '@servd/ui'

<ConfirmDialog
  open={open} title="Cancel this order?" description="This can't be undone."
  confirmLabel="Cancel order" danger loading={voiding}
  onConfirm={voidOrder} onCancel={close}
/>
```

## Do / Don't

- ✅ set `danger` for destructive confirms; use `loading` while the action runs.
- ❌ don't use for non-destructive info — that's a `Modal`.
