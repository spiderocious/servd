---
name: StepPips
kind: component
status: beta
audience: [owner, partner]
figma: 6238:19885
since: 0.9.0
props:
  - { name: total, type: number, default: undefined }
  - { name: current, type: number, default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens: [--color-brand, --color-border]
---

## What it is
The onboarding **step indicator** from the Servd sign-up wizard (Figma 6238:19885): a short row of
4px-tall rounded bars — current = wide brand bar (28px), upcoming = short muted bar (16px), completed
= short brand bar at 40% opacity. Not a full-width progress bar.

## When to use / not use
- Use at the top of a **short multi-step wizard** form (2–4 steps) where the design shows the pip row.
- For a determinate task bar (uploads, long progress), use `ProgressBar`.

## Props
- `total` — number of steps; `current` — 1-based current step.
- `label` — accessible label (defaults to "Step {current} of {total}").

## States
Default only — purely presentational; bars reflect done / current / upcoming by index.

## Accessibility
`role="group"` + `aria-label`; the bars themselves are `aria-hidden`.
