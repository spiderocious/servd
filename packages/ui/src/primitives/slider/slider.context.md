---
name: Slider
kind: primitive
status: stable
audience: [owner]
figma: TBD
since: 0.3.0
props:
  - { name: value, type: number, default: undefined }
  - { name: onChange, type: "(value: number) => void", default: undefined }
  - { name: min, type: number, default: 0 }
  - { name: max, type: number, default: 100 }
  - { name: step, type: number, default: 1 }
  - { name: disabled, type: boolean, default: false }
  - { name: className, type: string, default: undefined }
states: [default, focus-visible, disabled]
tokens: [--color-brand, --color-border-subtle, --color-panel-bg, --shadow-1, --radius-pill]
---

## What it is
A single-thumb range slider over a native `<input type="range">`, styled against the theme. The track
fills brand up to the thumb; the thumb is a round brand-bordered knob. Keyboard (arrows/Home/End) works
natively.

## When to use / not use
- Use for a continuous 1-D value the user drags (e.g. the logo cropper's zoom).
- Do not use for discrete option choice — use `SegmentedControl` or `Radio` instead.

## Props
- `value` / `onChange` — controlled numeric value and its setter.
- `min` / `max` / `step` — numeric range + granularity.
- `aria-label` — accessible name (there is no visible label).

## States
- **default** — brand-filled track up to the thumb.
- **focus-visible** — a brand focus ring on the thumb.
- **disabled** — dimmed, not interactive.

## Examples
```tsx
import { Slider } from '@servd/ui'

<Slider value={zoom} onChange={setZoom} min={1} max={3} step={0.01} aria-label="Zoom" />
```

## Do / Don't
- ✅ keep it controlled; own `value` in the parent.
- ❌ don't rebuild a range input with raw Tailwind in a screen — compose this.
