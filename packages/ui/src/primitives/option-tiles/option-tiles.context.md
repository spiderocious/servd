---
name: OptionTiles
kind: primitive
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2164:14972
since: 0.8.0
props:
  - { name: options, type: "OptionTile<T>[]" }
  - { name: value, type: "T" }
  - { name: onChange, type: "(value: T) => void" }
  - { name: label, type: "string" }
  - { name: disabled, type: "boolean", default: "false" }
  - { name: className, type: "string" }
states: [default, selected, disabled]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-badge-bg
  - --color-border-subtle
  - --color-panel-bg
---

## What it is
A single-select row of equal-width, individually bordered tiles. The selected tile is brand-tinted.

## When to use / not use
- Use for 2–5 short, mutually exclusive choices that deserve separate affordances (e.g. QR frame).
- Don't use for a joined view switch (`SegmentedControl`) or a long list (`Select`).

## Props
`options` (`{ value, label }`), `value`/`onChange` (controlled), `label` (required group name).

## States
default, selected, disabled.

## Examples
```tsx
<OptionTiles label="Frame" value={frame} onChange={setFrame} options={[{value:'none',label:'None'},{value:'card',label:'Card'}]} />
```

## Do / Don't
- ✅ Keep labels to one or two words.
- ❌ Don't allow multi-select — it is a radiogroup.
