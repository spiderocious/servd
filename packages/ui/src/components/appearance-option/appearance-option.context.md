---
name: AppearanceOption
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: icon, type: ReactNode, default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: description, type: string, default: undefined }
  - { name: selected, type: boolean, default: false }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, selected]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-border-strong
  - --color-text-primary
  - --color-text-muted
  - --radius-card
---

## What it is

A selectable row for a radio-style option list — icon, label, description, and a trailing radio dot.
`role="radio"` + `aria-checked`. The icon is a `ReactNode` (so a masked-URL icon or `<img>` works as
well as an `@icons` glyph) and the radio indicator is the themeable token dot.

## When to use / not use

- **Use** for appearance pickers and other "pick exactly one" settings lists.
- **Not** for on/off (use `Switch`) or a checklist (use `Checkbox`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | Primary line. |
| `description` | `string` | — | Secondary line (truncates). |
| `icon` | `ReactNode` | — | Any node — an `@icons` glyph, a masked-URL icon, or an `<img>`. |
| `selected` | `boolean` | `false` | Brand border + muted fill + filled dot. |
| `onClick` | `() => void` | — | |

## States

`default` · `selected`.

## Examples

```tsx
import { AppearanceOption } from '@servd/ui'

<div role="radiogroup" aria-label="Appearance">
  <AppearanceOption icon={<Sun />} label="Light" description="Bright and clear" selected />
  <AppearanceOption icon={<Moon />} label="Dark" description="Easier in a dim room" />
</div>
```

**Scope:** shared contract only. The guest menu-overlay sheet/popover variant (different
radius/padding, masked-URL icons) is deferred to the screen port per the user's cards-milestone
decision (separate components, not a shared expand) — Agent 2 builds it local to
`customer/screen/parts/menu-overlays`. Call site of this card: `design-system-screen.tsx`.

## Do / Don't

- ✅ group in a `role="radiogroup"`.
- ❌ don't pass a fixed-size raw `<img>` that fights the layout — size it to ~20px like the glyphs.
