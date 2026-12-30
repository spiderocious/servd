---
name: SummaryList
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: rows, type: "SummaryRow[]", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default]
depends_on: []
tokens:
  - --color-text
  - --color-text-muted
---

## What it is

A grey box of hairline-separated label/value rows.

## When to use / not use

- **Use** for confirmations and receipts. **Not** for tabular data (use `DataTable`).
