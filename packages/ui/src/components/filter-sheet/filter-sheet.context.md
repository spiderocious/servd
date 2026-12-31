---
name: FilterSheet
kind: component
status: beta
audience: [owner]
figma: 6340:125801
since: 0.1.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: title, type: string, default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: applyLabel, type: string, default: undefined }
  - { name: clearLabel, type: string, default: "Clear all" }
  - { name: onApply, type: "() => void", default: undefined }
  - { name: onClear, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
states: [default, open, closed]
depends_on: [Button]
tokens: [--color-panel, --color-border-subtle, --color-text, --color-text-muted]
---

## What it is
A filter overlay: a bottom sheet on mobile, a centered modal on desktop (same responsive pattern as
`ConfirmDialog`), with a titled header + close, a body of filter fields, and a two-button footer
("Clear all" + a primary apply button).

## When to use / not use
- Use for a "Filter X" overlay whose body is a short column of filter fields (Selects, date ranges).
- Do not use for a yes/no confirm (that's `ConfirmDialog`) or a full form (that's a Modal/Drawer).

## Props
- `open` — visibility.
- `title` — the header text.
- `children` — the filter fields.
- `applyLabel` — the primary button text (e.g. "Show 12 orders").
- `clearLabel` — the reset button text (default "Clear all").
- `onApply` / `onClear` / `onClose` — the three actions (close also fires on scrim click + Escape).

## States
- `open` — shown; body scroll locked, Escape + scrim close it.
- `closed` — renders nothing.

## Examples
```tsx
import { FilterSheet, Select } from '@servd/ui'

<FilterSheet open={open} title="Filter orders" applyLabel={`Show ${count} orders`}
  onApply={apply} onClear={reset} onClose={close}>
  <Field label="Date"><Select value={range} onChange={…}>…</Select></Field>
  <Field label="Table"><Select value={table} onChange={…}>…</Select></Field>
</FilterSheet>
```

## Do / Don't
- ✅ Keep the body to a few filter fields.
- ❌ Put a long scrolling form in it — use a Modal/Drawer instead.
