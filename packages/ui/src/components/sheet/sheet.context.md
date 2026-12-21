---
name: Sheet
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2164:13813
since: 0.8.0
props:
  - { name: open, type: "boolean" }
  - { name: onClose, type: "() => void" }
  - { name: title, type: "string" }
  - { name: subtitle, type: "string" }
  - { name: belowHeader, type: "ReactNode" }
  - { name: footer, type: "ReactNode" }
  - { name: width, type: "number", default: "520" }
  - { name: children, type: "ReactNode" }
  - { name: className, type: "string" }
states: [open, closed, phone-fullscreen, with-footer, with-stepper]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --shadow-drawer
---

## What it is
A task panel: right-hand on tablet/desktop, **full screen on phone**. Header (title, subtitle, close), an
optional strip under it, a scrolling body and a **sticky footer** for the actions.

## When to use / not use
- Use for multi-step create flows and result panels that need persistent actions.
- Don't use for a quick title + content overlay (`Drawer`) or a centred dialog (`Modal`/`WideModal`).

## Props
`open`/`onClose`, `title`, `subtitle`, `belowHeader` (e.g. `StepBars`), `footer` (action buttons), `width`
(px, tablet/desktop only), `children` (the body).

## States
open, closed, phone-fullscreen, with-footer, with-stepper.

## Examples
```tsx
<Sheet open title="New table" subtitle="Step 1 of 3" belowHeader={<StepBars … />} footer={<Button>Continue</Button>} onClose={close}>…</Sheet>
```

## Do / Don't
- ✅ Put the primary action last in `footer`; it stays visible while the body scrolls.
- ❌ Don't put long forms in `Drawer` when they need a persistent footer — use `Sheet`.
