---
name: Modal
kind: component
status: stable
audience: [owner, guest, waiter, kitchen, admin]
figma: TBD
since: 0.1.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: title, type: string, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: contentClassName, type: string, default: undefined }
  - { name: bare, type: boolean, default: false }
  - { name: width, type: number, default: 448 }
states: [open, closed, titled]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --radius-card
  - --shadow-2
---

## What it is

A centered modal dialog: a scrim, an optional header (title + close button), and a body. Locks page
scroll while open and closes on scrim click. Renders nothing when `open` is false.

## When to use / not use

- **Use** for a focused centered task (a form, a picker).
- For a side/bottom panel use `Drawer`; for a destructive confirm use `ConfirmDialog`; for a mobile
  content sheet use the sheet components.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Mounts the modal when true. |
| `title` | `string` | — | Header title (also the `aria-label`). |
| `onClose` | `() => void` | — | Scrim click + close button; omit for a non-dismissable modal. |
| `children` | `ReactNode` | — | Body content. |
| `contentClassName` | `string` | — | Extra classes on the panel (e.g. a wider `max-w-*`). |
| `bare` | `boolean` | `false` | No header chrome (title row, hairline, close X); the caller renders its own heading. Scrim click + Escape still close. |
| `width` | `number` | `448` | Max panel width in px (e.g. `520` for the payout-account dialogs). |

## States

`open` · `closed` (renders null) · `titled` (header shown).

## Behavior

Locks `body` scroll while open; closes on scrim click **and Escape**; moves focus into the dialog on
open and restores it to the previously-focused element on close. **A11y fix (surfaced):** the old
component had `aria-modal="true"` but no Escape / focus handling — a latent keyboard-accessibility gap
fixed in the rebuild. A full focus-**trap** (tab containment) is still a possible future enhancement.

## Examples

```tsx
import { Modal } from '@servd/ui'

<Modal open={open} title="Edit item" onClose={close}>
  <ItemForm … />
</Modal>
```

## Do / Don't

- ✅ pass `onClose` so the scrim + button dismiss it.
- ❌ don't nest scrollable content without a max-height — set it via `contentClassName`.
