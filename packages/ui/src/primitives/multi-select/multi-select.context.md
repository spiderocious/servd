---
name: MultiSelect
kind: primitive
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#198:50100
since: 0.8.0
props:
  - { name: options, type: "MultiSelectOption[]" }
  - { name: values, type: "string[]" }
  - { name: onChange, type: "(values: string[]) => void" }
  - { name: placeholder, type: "string", default: "Select…" }
  - { name: emptyText, type: "string" }
  - { name: label, type: "string" }
  - { name: id, type: "string" }
  - { name: disabled, type: "boolean", default: "false" }
  - { name: className, type: "string" }
states: [closed, open, empty, disabled]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-border-focus
  - --color-brand-primary
  - --color-panel-bg
---

## What it is
A dropdown field for choosing several options: the trigger shows the picks as a comma-separated line and the
panel is a checklist that stays open while you tick more.

## When to use / not use
- Use for picking a handful of items from a short list (menu groups on a table).
- Don't use for a single choice (`Select`) or a long searchable list.

## Props
`options` (`value`, `label`, optional `description`), `values`/`onChange` (controlled), `placeholder`,
`emptyText`, `label` (accessible name), `id`, `disabled`.

## States
closed, open, empty (no options), disabled.

## Examples
```tsx
<MultiSelect label="Menu groups" options={groups} values={ids} onChange={setIds} placeholder="All menus" />
```

## Do / Don't
- ✅ Put a one-line `description` on options when the difference isn't obvious from the name.
- ❌ Don't use it for more than ~10 options — it has no search.
