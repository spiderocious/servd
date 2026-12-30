---
name: SupportPanel
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.5.0
props:
  - { name: open, type: "boolean", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: title, type: "string", default: undefined }
  - { name: onBack, type: "() => void", default: undefined }
  - { name: children, type: "ReactNode", default: undefined }
states: [default, with back]
depends_on: [Modal, Drawer]
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

The Help & support shell: dialog on desktop, full-height sheet on phone, with a title row and optional back arrow.

## When to use / not use

- **Use** to host support views. **Not** a generic modal.
