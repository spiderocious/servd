---
name: FilterPanel
kind: component
status: stable
audience: [owner]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6145-45898
since: 0.4.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: sections, type: "ReadonlyArray<FilterSection>", default: undefined }
  - { name: onClear, type: "() => void", default: undefined }
  - { name: onApply, type: "() => void", default: undefined }
  - { name: align, type: "'start' | 'end'", default: end }
  - { name: className, type: string, default: undefined }
states: [open, closed, mobile-sheet]
depends_on: [Button, Drawer]
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-brand
  - --color-nav-item-active
---

## What it is

The filter popover: a left rail of categories beside the active category's pane, with **Clear all** and
**Apply filters** at the bottom. Anchored under its trigger (put it in a `position: relative` wrapper next
to a `FilterButton`) from `md` up; a bottom sheet on phone where the rail becomes a chip row. Closes on
outside click / Escape. `FilterChecklist` is the stock pane (labelled square checkboxes).

## When to use

Any list that filters by several independent facets (Finance › Sales history: Date, Status, Amount,
Tables, Menu items). Presentational — the caller owns the draft selection and what Apply does.
