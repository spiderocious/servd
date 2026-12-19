---
name: Drawer
kind: component
status: stable
audience: [owner, guest, waiter, kitchen, admin]
figma: TBD
since: 0.1.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: direction, type: "'right' | 'bottom'", default: "right" }
  - { name: size, type: "'sm' | 'md'", default: "sm" }
  - { name: title, type: string, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: contentClassName, type: string, default: undefined }
states: [right, bottom, titled, closed]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --radius-drawer
  - --shadow-2
  - --motion-drawer
  - --easing-out
  - --easing-in-out
---

## What it is

A side (`right`) or bottom panel with a scrim, an optional header, and a scrollable body. Locks page
scroll while open and closes on scrim click. Renders nothing when `open` is false.

## When to use / not use

- **Use** `direction="right"` for a side panel (filters, detail), `direction="bottom"` for a mobile
  sheet.
- For a centered dialog use `Modal`; for a confirm use `ConfirmDialog`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Mounts the drawer when true. |
| `direction` | `right\|bottom` | `right` | Side panel vs bottom sheet. |
| `size` | `sm\|md` | `sm` | Right-drawer width: `sm` 320px (compact detail), `md` 480px (form editors). |
| `title` | `string` | — | Header title. |
| `onClose` | `() => void` | — | Scrim click + close button. |
| `children` | `ReactNode` | — | Body (scrolls). |
| `contentClassName` | `string` | — | Extra classes on the panel. |

## States

`right` · `bottom` · `titled` · `closed` (renders null).

## Behavior

Locks `body` scroll while open; closes on scrim click **and Escape**; moves focus into the panel on
open and restores it on close; scrim/panel transitions use the `--motion-drawer` + easing tokens.
**A11y fix (surfaced):** the old component had `aria-modal="true"` but no Escape / focus handling — a
latent keyboard-accessibility gap fixed in the rebuild. A full focus-**trap** is a possible future
enhancement.

## Examples

```tsx
import { Drawer } from '@servd/ui'

<Drawer open={open} direction="right" title="Filters" onClose={close}>
  <FilterForm … />
</Drawer>
```

## Do / Don't

- ✅ use `bottom` on mobile surfaces; the body scrolls within the panel.
- ❌ don't put a fixed-height body — let the panel's scroll handle overflow.
