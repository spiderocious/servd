---
name: BreakDialog
kind: component
status: stable
audience: [waiter]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6006-4657
since: 0.4.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: onStart, type: "(coverId: string | null, minutes: number | null) => void", default: undefined }
  - { name: covers, type: "ReadonlyArray<BreakCover>", default: undefined }
  - { name: presets, type: "ReadonlyArray<number>", default: "[10, 15, 30]" }
  - { name: defaultMinutes, type: number, default: 15 }
  - { name: pending, type: boolean, default: undefined }
states: [default, changing-cover, no-colleagues, pending]
depends_on: [Modal, Drawer, Button, Avatar, ListRow, Box, Row, Stack, Spacer, Text]
tokens:
  - --color-brand
  - --color-page-bg
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-muted
---

## What it is

The waiter's "Take a break" dialog: pick how long (10 / 15 / 30 min / **Until back**), who covers (the
first teammate by default; **Change** swaps the card for a picker with a "No one in particular" row) and
press **Start N min break**. A centred 460px dialog from `md` up; a bottom sheet on phone with a
full-width primary action.

## When to use

Only the waiter "Me" screen. There is no custom-length entry (decided 2026-12-30) — "Until back" is the
open-ended choice.

## Example

```tsx
<BreakDialog
  open={open}
  onClose={close}
  onStart={(coverId, minutes) => startBreak.mutate({ coverUserId: coverId, minutes })}
  covers={colleagues.map((c) => ({ id: c.userId, name: c.name, meta: 'Main hall · 2 tables · available' }))}
/>
```
