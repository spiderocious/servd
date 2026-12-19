---
name: ProgressBar
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.3.0
props:
  - { name: value, type: number, default: undefined }
  - { name: max, type: number, default: "100" }
  - { name: size, type: "'sm' | 'md'", default: "md" }
  - { name: fillClassName, type: string, default: "bg-brand" }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [empty, partial, full]
depends_on: []
tokens:
  - --color-page-bg
  - --color-brand-primary
---

## What it is

A determinate progress track. Built from the owner onboarding checklist ("1 of 4 done",
`owner-dashboard-screen.tsx`). Clamps `value` into `[0, max]` and exposes `role="progressbar"` with the
value/min/max ARIA attributes.

## When to use / not use

- **Use** for determinate progress: onboarding completion, an upload's percent.
- **Do not** use for indeterminate loading (use `Spinner`) or multi-step wizards (use `Stepper`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `number` | — | Completed amount. |
| `max` | `number` | `100` | Total. |
| `size` | `'sm' \| 'md'` | `md` | Track height (6 / 8 px). |
| `fillClassName` | `string` | `bg-brand` | Fill color token class. |
| `label` | `string` | — | `aria-label`. |

## Behavior

- Width animates on value change; fill clamps to the track and rounds its ends.
- Token-only; override the fill with any `bg-*` token class (e.g. `bg-positive`).
