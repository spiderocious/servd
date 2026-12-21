---
name: NumberStepper
kind: primitive
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2164:13836
since: 0.8.0
props:
  - { name: value, type: "number" }
  - { name: onChange, type: "(value: number) => void" }
  - { name: min, type: "number", default: "1" }
  - { name: max, type: "number", default: "99" }
  - { name: step, type: "number", default: "1" }
  - { name: label, type: "string" }
  - { name: disabled, type: "boolean", default: "false" }
  - { name: className, type: "string" }
states: [default, at-min, at-max, disabled]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-kbd-bg
  - --color-panel-bg
  - --color-text-primary
---

## What it is
A − / value / + control for small whole numbers such as seats. Clamps to `min`/`max`; the matching button
disables at a limit.

## When to use / not use
- Use for a bounded small integer where typing is error-prone.
- Don't use for free numeric entry (use `Input type="number"`) or money.

## Props
`value`/`onChange` (controlled), `min`, `max`, `step`, `label` (required accessible name).

## States
default, at-min (− disabled), at-max (+ disabled), disabled.

## Examples
```tsx
<NumberStepper label="Seats" value={seats} onChange={setSeats} min={1} max={40} />
```

## Do / Don't
- ✅ Always pass `label` — the buttons derive their accessible names from it.
- ❌ Don't wrap it in a `FormField` `htmlFor` (it isn't a single input); use `FieldLabel` above it.
