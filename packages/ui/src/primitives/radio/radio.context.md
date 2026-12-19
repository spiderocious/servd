---
name: Radio
kind: primitive
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: value, type: string, default: undefined }
  - { name: label, type: ReactNode, default: undefined }
  - { name: disabled, type: boolean, default: undefined }
states: [unchecked, checked, disabled, focus]
depends_on: []
tokens:
  - --color-border-strong
  - --color-panel-bg
  - --color-brand-primary
  - --color-border-focus
  - --color-text-primary
---

## What it is

A single-select control: `RadioGroup` holds the selected value + change handler and shares an input
`name` via context; `Radio` is one option with a custom dot (a visually-hidden native radio drives it via
`peer-*`, matching `Checkbox`). The residual forms gap from the extraction (legacy `RadioDot`, ~7 uses) —
additive to the existing forms layer, not a new layer.

## When to use / not use

- **Use** for a small mutually-exclusive choice with all options visible (2–5): a settings single-select,
  a payment-method pick.
- **Do not** use for many options (use `Select`), for a segmented inline toggle (use `SegmentedControl`),
  or for multi-select (use `Checkbox`).

## Props

### `RadioGroup`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string \| undefined` | — | Selected option value. |
| `onChange` | `(value) => void` | — | Selection callback. |
| `name` | `string` | auto | Shared input name; auto-generated if omitted. |
| `disabled` | `boolean` | — | Disables the whole group. |
| `label` | `string` | — | `aria-label` for the `radiogroup`. |

### `Radio`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string` | — | This option's value. |
| `label` | `ReactNode` | — | Clickable label beside the dot. |
| `disabled` | `boolean` | — | Disables just this option. |

## Behavior

- `Radio` reads selection from `RadioGroup` context and throws if used outside one.
- Keyboard + semantics are native (`role="radiogroup"` + native radios), so arrow-key navigation and
  form submission work for free.
- Focus ring + checked dot are token-driven; disabled dims and blocks interaction.
