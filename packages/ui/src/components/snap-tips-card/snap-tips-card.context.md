---
name: SnapTipsCard
kind: component
status: stable
audience: [owner]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6060-30436
since: 0.4.0
props:
  - { name: tips, type: "ReadonlyArray<string>", default: undefined }
  - { name: className, type: string, default: undefined }
states: [default]
depends_on: []
tokens:
  - --color-page-bg
  - --color-brand-muted
  - --color-badge-bg
  - --color-positive
  - --color-negative
---

## What it is

The "For the best results" card beside the AI-Snap drop zone: two small illustrated examples — a flat,
bright menu page ("All prices readable") and a tilted, blurry one ("Can't read prices") — over a checklist
of shooting tips.

## Example

```tsx
<SnapTipsCard tips={['Lay the menu flat in good light, with no glare', 'One page per photo']} />
```
