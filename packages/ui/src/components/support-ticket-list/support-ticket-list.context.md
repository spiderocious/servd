---
name: SupportTicketList
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.5.0
props:
  - { name: tickets, type: "SupportTicketItem[]", default: undefined }
  - { name: onOpen, type: "(id: string) => void", default: undefined }
  - { name: footer, type: "ReactNode", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default, unread]
depends_on: [Badge]
tokens:
  - --color-text
  - --color-text-muted
  - --color-brand
---

## What it is

A user’s support conversations: subject, latest message, status chip, unread dot.

## When to use / not use

- **Use** for the Help & support list. **Not** for the team inbox (it has more columns).
