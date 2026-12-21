---
name: WideModal
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#198:50072
since: 0.8.0
props:
  - { name: open, type: "boolean" }
  - { name: onClose, type: "() => void" }
  - { name: label, type: "string" }
  - { name: header, type: "ReactNode" }
  - { name: footer, type: "ReactNode" }
  - { name: maxWidth, type: "number", default: "1000" }
  - { name: children, type: "ReactNode" }
  - { name: className, type: "string" }
states: [open, closed, phone-fullscreen, with-footer]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --shadow-modal
---

## What it is
A large centred dialog for editing a record side by side: a header slot, a scrolling body and a tinted sticky
footer. On **phone it is a full-screen page** with the footer pinned to the bottom.

## When to use / not use
- Use for a wide, two-column record editor (table details + QR designer).
- Don't use for a short confirmation/form (`Modal`) or a step flow with a stepper (`Sheet`).

## Props
`open`/`onClose`, `label` (accessible name), `header` (whole header row incl. any close button), `footer`,
`maxWidth` (desktop), `children`.

## States
open, closed, phone-fullscreen, with-footer.

## Examples
```tsx
<WideModal open label="Table 4" header={<MyHeader />} footer={<MyActions />} onClose={close}>…</WideModal>
```

## Do / Don't
- ✅ On phone, restructure the body (stack or tab it) — WideModal only provides the full-screen frame.
- ❌ Don't forget a close control in `header`; the modal itself renders none.
