---
name: SupportThread
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.5.0
props:
  - { name: subject, type: "string", default: undefined }
  - { name: reference, type: "string", default: undefined }
  - { name: status, type: "SupportStatus", default: undefined }
  - { name: messages, type: "SupportMessageItem[]", default: undefined }
  - { name: onSend, type: "(body: string) => Promise<void>", default: undefined }
  - { name: onToggleResolved, type: "() => Promise<void>", default: undefined }
  - { name: viewer, type: "'user' | 'admin'", default: 'user' }
  - { name: className, type: "string", default: undefined }
states: [default, resolved, sending, error]
depends_on: [Badge, Button, Textarea]
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

One support conversation: header, message bubbles and a reply box.

## When to use / not use

- **Use** for the user’s thread and the team’s reply pane (set `viewer`). **Not** for live chat.
