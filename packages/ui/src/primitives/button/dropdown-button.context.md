---
name: DropdownButton
kind: primitive
status: stable
audience: [owner, kitchen, waiter, admin]
figma: TBD
since: 0.2.0
props:
  - { name: children, type: ReactNode, default: undefined }
  - { name: items, type: "MenuItem[]", default: undefined }
  - { name: variant, type: "'primary' | 'secondary' | 'danger' | 'ghost'", default: "secondary" }
  - { name: size, type: "'md' | 'sm'", default: "md" }
  - { name: weight, type: "'semibold' | 'medium'", default: "medium" }
  - { name: leftIcon, type: ReactNode, default: undefined }
  - { name: align, type: "'start' | 'end'", default: "end" }
  - { name: menuLabel, type: string, default: undefined }
  - { name: disabled, type: boolean, default: false }
  - { name: className, type: string, default: undefined }
states: [closed, open]
depends_on: [Button, Menu]
tokens: []
---

## What it is

A `Button` with a trailing caret that opens a `Menu` of items. It is pure composition — the trigger is
a real `Button` and the popover is a real `Menu`, so it inherits their styling and a11y with no new
visuals. The caret rotates 180° while open; the trigger carries `aria-haspopup="menu"` + `aria-expanded`.

## When to use / not use

- **Use** for a trigger that opens a short list of choices or actions: a date-range picker, a
  location/business switcher, a row's overflow actions. Closes the multi-item `ChevronDown` dropdowns
  in `frontend/` (date-range `owner-dashboard-screen.tsx:45`, business switcher `owner-shell.tsx:422`).
- **Do not use** for a single action (plain `Button`), a form field (`Select`), or a blocking choice
  (`ConfirmDialog`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | `ReactNode` | — | Trigger label. |
| `items` | `MenuItem[]` | — | Passed straight to `Menu` (`{ label, onSelect, icon?, selected?, destructive?, disabled? }`). |
| `variant` / `size` / `weight` / `leftIcon` | — | Forwarded to the trigger `Button` (defaults `secondary` / `md` / `medium`). |
| `align` | `'start' \| 'end'` | `end` | Which edge the menu aligns to (trailing-caret buttons usually align `end`). |
| `menuLabel` | `string` | — | Accessible name for the menu. |
| `disabled` | `boolean` | `false` | Disables the trigger. |

## Behavior

Owns its own `open` state (the one place in the Button family that holds state) and toggles it on
click; the `Menu` handles keyboard nav, Escape, click-outside, and focus-return. For the full menu
semantics (roving focus, selected checks), see `Menu`. This is RFC #4 §2.4 option **(a)**: a complete
`Menu` primitive rather than an ad-hoc toggle-list, chosen because the real call sites are genuinely
multi-item, keyboard-navigable menus.
