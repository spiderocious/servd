---
name: ProgressTimeline
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: steps, type: "TimelineStep[]", default: undefined }
  - { name: className, type: "string", default: undefined }
states: [default]
depends_on: []
tokens:
  - --color-text
  - --color-text-muted
---

## What it is

A compact vertical status timeline (done / active / pending).

## When to use / not use

- **Use** for a short lifecycle (payout: requested → processing → paid). **Not** for long histories.
