---
name: Component
kind: component            # primitive | layout | component
status: beta               # stable | beta | deprecated
audience: []               # which apps use it: owner | kitchen | waiter | guest | admin. ≥2 → @servd/ui; 1 → that app's features/widgets
figma: TBD                 # node id in file t5MZFVZAArNfdpuB8L1WZd (from sprint 006 screen-map.md), or TBD
since: 0.1.0
props:                     # every public prop. `servd ui check` verifies each name exists in the TS props.
  - { name: children, type: ReactNode, default: undefined }
states: []                 # default | hover | focus-visible | loading | disabled | empty | error | …
depends_on: []             # other @servd/ui components this renders
tokens: []                 # --color-* / --radius-* / --space-* it uses
---

## What it is
One or two sentences: the component's single responsibility.

## When to use / not use
- Use for …
- Do not use for … (point to the alternative component).

## Props
A short table of the public props and what each does.

## States
List the visual states and when each shows.

## Examples
```tsx
import { Component } from '@servd/ui'

<Component>…</Component>
```

## Do / Don't
- ✅ the intended usage
- ❌ the anti-pattern (especially: raw Tailwind in a screen that this component should replace)
