---
name: Stepper
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: steps, type: "StepperStep[]", default: undefined }
  - { name: current, type: number, default: undefined }
  - { name: orientation, type: "'horizontal' | 'vertical'", default: "horizontal" }
  - { name: className, type: string, default: undefined }
states: [done, current, upcoming, horizontal, vertical]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is

A wizard step indicator (done / current / upcoming) with connectors that fill up to the current step.
Built from the 3-step flows in `new-table-drawer`, onboarding, and ai-snap processing. Presentational —
the consumer owns `current`.

## When to use / not use

- **Use** above a multi-step wizard/flow to show progress.
- **Do not** use for in-page tabs (`Tabs`) or a determinate percentage (that's `ProgressBar`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `steps` | `StepperStep[]` | — | `{ label, sub? }[]`. |
| `current` | `number` | — | 0-based current index; earlier steps are "done". |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal` | Layout. |

## Behavior

- Done steps show a check in a brand-filled circle; current is brand-outlined; upcoming is muted.
- Connectors between circles fill brand up to the current step.
- `aria-current="step"` on the active item; the list is an ordered `<ol>`.
