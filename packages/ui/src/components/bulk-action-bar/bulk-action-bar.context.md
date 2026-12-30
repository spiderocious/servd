---
name: BulkActionBar
kind: component
status: stable
audience: [owner]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6151-53310
since: 0.4.0
props:
  - { name: count, type: number, default: undefined }
  - { name: actions, type: "ReadonlyArray<BulkAction>", default: undefined }
  - { name: onClear, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [hidden, shown]
depends_on: []
tokens:
  - --shadow-modal
---

## What it is

The dark floating bar shown while list rows are selected: a count chip ("10 selected"), the bulk actions, a
red destructive action after a divider, and a ✕ that clears the selection. Fixed bottom-centre; on phone it
spans the width and the actions scroll sideways. Renders nothing when `count` is 0.

## When to use

Any `DataTable` with `selectable` rows that supports bulk actions (Tables & QR). Presentational — the
caller owns the selection and what each action does.
