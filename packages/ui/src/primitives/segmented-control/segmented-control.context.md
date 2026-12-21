---
name: SegmentedControl
kind: primitive
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: options, type: "SegmentedOption<T>[]", default: undefined }
  - { name: value, type: T, default: undefined }
  - { name: onChange, type: "(value: T) => void", default: undefined }
  - { name: size, type: "'sm' | 'md'", default: "md" }
  - { name: variant, type: "'default' | 'pill'", default: "default" }
  - { name: fill, type: boolean, default: "false" }
  - { name: label, type: string, default: undefined }
  - { name: disabled, type: boolean, default: "false" }
  - { name: className, type: string, default: undefined }
states: [default, selected, fill, disabled]
depends_on: []
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-text-primary
  - --color-text-muted
---

## What it is

A pill-group single-select where all options are visible and one is highlighted. The segmented sibling of
the dropdown `Select` — the legacy `InlineSelect` (~13 uses, `settings/shared.tsx`), additive to the forms
layer (RFC #6 #11). `role="radiogroup"` with `aria-checked` segments; generic over the value union.

## When to use / not use

- **Use** for a short set of mutually-exclusive options you want visible inline: a billing-period toggle,
  a 2–4 way view switch, a small filter.
- **Do not** use for many options (use `Select`), stacked radios with descriptions (use `Radio`), in-page
  content tabs (use `Tabs`), or app navigation (`AppShell`/`WaiterTabBar`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` | `SegmentedOption<T>[]` | — | `{ value, label }[]`; `value` is the generic union. |
| `value` | `T` | — | Selected value. |
| `onChange` | `(value) => void` | — | Selection callback. |
| `size` | `'sm' \| 'md'` | `md` | Compact or default. |
| `fill` | `boolean` | `false` | Stretch segments to fill width (equal). |
| `label` | `string` | — | `aria-label` for the group. |
| `disabled` | `boolean` | `false` | Disables all segments. |

## Behavior

- Generic `<T extends string>` so `value`/`onChange` are typed to the option union, not `string`.
- The active segment gets the raised `bg-panel` + shadow; inactive are muted. Track is `bg-page`.
- `role="radiogroup"` + `role="radio"`/`aria-checked` for assistive tech.
