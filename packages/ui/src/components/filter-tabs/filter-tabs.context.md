---
name: FilterTabs
kind: component
status: beta
audience: [owner, partner, admin]
figma: 6237:17403
since: 0.9.0
props:
  - { name: tabs, type: "FilterTab<T>[]", default: undefined }
  - { name: value, type: T, default: undefined }
  - { name: onChange, type: "(id: T) => void", default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default, active]
depends_on: []
tokens: [--color-kbd-bg, --color-panel, --color-text, --color-text-muted]
---

## What it is
The segmented **pill-group status filter**: a grey `kbd-bg` track with a white pill behind the active
tab, each tab a label + an optional muted count. The dashboard / payouts "All · Setting up · On trial
· Active · Ended" filter (Figma 6237:17403).

## When to use / not use
- Use for **filtering a list by status** inline above a table/grid, where the design shows the grey
  segmented track with counts.
- Do **not** use for section navigation / sub-tabs — those are the underline `Tabs` component
  (e.g. Settings → Profile/Payouts/Security).

## Props
- `tabs` — `{ id, label, count? }[]`.
- `value` / `onChange` — the selected id and its setter.
- `label` — accessible name for the `tablist`.

## States
- default — muted label, transparent background.
- active — white pill (`panel` + soft shadow), primary label; the count stays muted.

## Accessibility
`role="tablist"` with `role="tab"` + `aria-selected` buttons.
