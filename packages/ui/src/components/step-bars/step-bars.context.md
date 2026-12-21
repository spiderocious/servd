---
name: StepBars
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2164:13813
since: 0.8.0
props:
  - { name: steps, type: "StepBarsStep[]" }
  - { name: current, type: "number" }
  - { name: className, type: "string" }
states: [done, current, upcoming]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-positive-solid
  - --color-kbd-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is
A compact wizard progress strip: a thin bar per step (brand up to the current step) with a numbered badge
and label beneath. Done steps get a green check. Used under the header of the 3-step New table sheet.

## When to use / not use
- Use for a short (2–4 step) flow inside a sheet/drawer where a full connector `Stepper` is too heavy.
- Don't use for a standalone page stepper with sub-labels — that is `Stepper`.

## Props
`steps` (labels in order), `current` (0-based index; earlier steps render done).

## States
done (green ✓), current (brand badge, bold label), upcoming (outlined badge, muted label).

## Examples
```tsx
<StepBars steps={[{label:'Table details'},{label:'Ordering'},{label:'QR code'}]} current={1} />
```

## Do / Don't
- ✅ Keep labels one or two words — they truncate.
- ❌ Don't make the bars clickable; navigation belongs to the footer's Back/Continue.
