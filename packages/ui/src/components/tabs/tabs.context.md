---
name: Tabs
kind: component
status: stable
audience: [owner, admin, kitchen]
figma: TBD
since: 0.3.0
props:
  - { name: tabs, type: "TabItem[]", default: undefined }
  - { name: value, type: string, default: undefined }
  - { name: onChange, type: "(id: string) => void", default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: stepper, type: boolean, default: false }
  - { name: className, type: string, default: undefined }
states: [default, active, "with count chip", hover]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
  - --color-kbd-bg
---

## What it is

An in-page underline tab bar with optional count chips. `role="tablist"` + `role="tab"` with
`aria-selected`; the active tab carries the underline and `text-primary`, inactive tabs are muted. Built
from the real menu-section tabs in `owner-menu-group-screen.tsx:1417` (All items / Categories / Add-ons,
each with a count chip).

## When to use / not use

- **Use** to switch **content sections within a page**: menu sections, settings areas, a report's
  sub-views.
- **Do not** use for app navigation (routes) — that's `AppShell` (`tabs` shape in the kitchen header) or
  `WaiterTabBar` (bottom nav). Do not use for a binary on/off (use `Switch`) or a segmented single-select
  form control (use `SegmentedControl`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tabs` | `TabItem[]` | — | `{ id, label, count? }`. `count` renders a chip after the label. |
| `value` | `string` | — | Active tab id (controlled). |
| `onChange` | `(id) => void` | — | Selection callback. |
| `label` | `string` | — | `aria-label` for the tablist. |

## Behavior

- Controlled: the consumer owns `value` and switches the panel it shows; Tabs is just the bar.
- The count chip is optional per tab; omit `count` for a label-only tab.
- Token-only; the count chip uses `bg-kbd-bg` (the frozen token for the old `#efefed` chip).
- Overflow: when the tabs are wider than their container (narrow/mobile), the strip itself scrolls on
  the x-axis (`overflow-x-auto scrollbar-none`) instead of pushing the page sideways. To pin the strip
  while a long panel scrolls, the consumer wraps `<Tabs>` in a `sticky top-0` box with a panel bg (see
  owner orders screen).
