---
name: ActionBanner
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: icon, type: "ReactNode", default: undefined }
  - { name: title, type: "string", default: undefined }
  - { name: description, type: "string", default: undefined }
  - { name: action, type: "ReactNode", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default, "no action"]
depends_on: []
tokens:
  - --color-text
  - --color-text-muted
---

## What it is

A neutral grey panel: icon, title, description and one trailing action.

## When to use / not use

- **Use** for a setting statement with a single CTA. **Not** for status messages (use `Banner`).
