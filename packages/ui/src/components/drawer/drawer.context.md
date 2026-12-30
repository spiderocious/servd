---
name: Drawer
kind: component
status: stable
audience: [owner, guest, waiter, kitchen, admin]
figma: TBD
since: 0.1.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: direction, type: "'right' | 'bottom'", default: "responsive (bottom on phone, right at md+)" }
  - { name: size, type: "'sm' | 'md'", default: "md" }
  - { name: title, type: string, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: contentClassName, type: string, default: undefined }
  - { name: bare, type: boolean, default: false }
states: [responsive (bottom<md / right>=md), right, bottom, titled, closed]
depends_on: [Responsive]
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
scroll while open and closes on scrim click. Renders nothing when `open` is false. **By default it is
responsive — a bottom sheet on phone (`base`, <md) and a right drawer at `md`+ — Drawer owns this switch
(like AppShell owns sidebar↔rail↔drawer and DataTable owns row↔card).** Pass an explicit `direction` to
pin the anchor at every width.

## When to use / not use

- **Default (no `direction`)** gives the right responsive behaviour on every surface — prefer it.
- Pass `direction="right"` or `direction="bottom"` only to **pin** the anchor regardless of width (e.g.
  a kiosk/tablet-only surface that always wants a side panel).
- For a centered dialog use `Modal`; for a confirm use `ConfirmDialog`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean` | — | Mounts the drawer when true. |
| `direction` | `right\|bottom` | responsive | Omit → bottom sheet on phone, right drawer at md+. Pass a value to pin it at all widths (override wins). |
| `size` | `sm\|md` | `md` | Right-drawer width: `md` 480px (standard — QR/sale/payout/table/form editors), `sm` 320px (opt-in compact). |
| `title` | `string` | — | Header title. |
| `onClose` | `() => void` | — | Scrim click + close button. |
| `children` | `ReactNode` | — | Body (scrolls). |
| `contentClassName` | `string` | — | Extra classes on the panel. |
| `bare` | `boolean` | `false` | No header chrome; a bottom sheet shows a drag handle instead and the caller renders its own heading. |

## States

`responsive` (default — bottom <md / right ≥md) · `right` (pinned) · `bottom` (pinned) · `titled` ·
`closed` (renders null).

## Behavior

Locks `body` scroll while open; closes on scrim click **and Escape**; moves focus into the panel on
open and restores it on close; scrim/panel transitions use the `--motion-drawer` + easing tokens.
**A11y fix (surfaced):** the old component had `aria-modal="true"` but no Escape / focus handling — a
latent keyboard-accessibility gap fixed in the rebuild. A full focus-**trap** is a possible future
enhancement.

## Examples

```tsx
import { Drawer } from '@servd/ui'

// Responsive by default: bottom sheet on phone, right drawer at md+.
<Drawer open={open} title="Filters" onClose={close}>
  <FilterForm … />
</Drawer>

// Pin the anchor (e.g. a kiosk surface that always wants a side panel):
<Drawer open={open} direction="right" title="Dish" onClose={close}>…</Drawer>
```

## Do / Don't

- ✅ **omit `direction`** on normal surfaces — the responsive default is the Figma behaviour (bottom on
  phone, right on desktop).
- ✅ pass an explicit `direction` only to pin a kiosk/tablet surface.
- ❌ don't put a fixed-height body — let the panel's scroll handle overflow.
