---
name: FieldLabel
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#198:50094
since: 0.8.0
props:
  - { name: children, type: "ReactNode" }
  - { name: htmlFor, type: "string" }
  - { name: hint, type: "string" }
  - { name: help, type: "string" }
  - { name: className, type: "string" }
states: [default, with-hint, with-help]
depends_on: []
tokens:
  - --color-text-primary
  - --color-text-muted
---

## What it is
A form label with an optional muted suffix (e.g. "(optional)") and an optional (?) help glyph.

## When to use / not use
- Use for switch rows, groups and compound controls without a single input to label.
- Don't use when a `FormField` fits (single input + hint/error) — use that.

## Props
`children` (text), `htmlFor`, `hint`, `help` (tooltip + accessible description).

## States
default, with-hint, with-help.

## Examples
```tsx
<FieldLabel hint="(optional)" help="Only staff see this.">Note for staff</FieldLabel>
```

## Do / Don't
- ✅ Keep `help` to one short sentence.
- ❌ Don't put required information only in `help` — it is a hover affordance.
