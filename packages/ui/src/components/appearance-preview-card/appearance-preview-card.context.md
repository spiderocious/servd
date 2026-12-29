---
name: AppearancePreviewCard
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.1.0
props:
  - { name: mode, type: "'light' | 'system' | 'dark'", default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: selected, type: boolean, default: false }
  - { name: onClick, type: "() => void", default: undefined }
states: [default, selected]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-border-strong
  - --color-text-primary
  - --radius-card
---

## What it is

A selectable theme card for the owner's Appearance setting: a miniature window preview (light, dark, or
split for "system") above a radio and label. `role="radio"` + `aria-checked`. The preview colours are
deliberately fixed — the card illustrates a theme, so it looks the same whichever theme is active.

## When to use / not use

- **Use** for a Light / System / Dark picker, three across.
- **Not** for generic single-choice rows (use `AppearanceOption`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `mode` | `'light' \| 'system' \| 'dark'` | — | Which theme the preview shows. |
| `label` | `string` | — | e.g. "Light mode". |
| `selected` | `boolean` | `false` | Brand border + filled radio. |
| `onClick` | `() => void` | — | |

## States

`default` · `selected`.

## Examples

```tsx
<div role="radiogroup" aria-label="Appearance" className="flex gap-3">
  <AppearancePreviewCard mode="light" label="Light mode" selected />
  <AppearancePreviewCard mode="system" label="System mode" />
  <AppearancePreviewCard mode="dark" label="Dark mode" />
</div>
```

## Do / Don't

- ✅ group in a `role="radiogroup"`.
- ❌ don't theme the preview colours — they must stay fixed.
