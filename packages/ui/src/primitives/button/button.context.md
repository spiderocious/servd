---
name: Button
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "Button/Only Icon/Quaternary/Disabled/Medium" (1 variant · 1:703) — figma-sync
since: 0.1.0
props:
  - { name: variant, type: "'primary' | 'secondary' | 'danger' | 'ghost'", default: "primary" }
  - { name: size, type: "'lg' | 'md' | 'sm'", default: "md" }
  - { name: weight, type: "'semibold' | 'medium'", default: "semibold" }
  - { name: loading, type: boolean, default: false }
  - { name: leftIcon, type: ReactNode, default: undefined }
  - { name: rightIcon, type: ReactNode, default: undefined }
  - { name: fullWidth, type: boolean, default: false }
  - { name: iconOnly, type: boolean, default: false }
  - { name: disabled, type: boolean, default: undefined }
states: [default, hover, active, focus-visible, loading, disabled, icon-only]
depends_on: []
tokens:
  - --color-brand
  - --color-brand-hover
  - --color-text
  - --color-border
  - --color-border-focus
  - --color-action-secondary-hover
  - --color-action-ghost-hover
  - --color-destructive
  - --color-destructive-hover
  - --radius-pill
---

## What it is

The single button in the Servd system. Every clickable action is a `Button` — screens must never
hand-roll a `<button>` with their own Tailwind. Ported verbatim (design + behavior) from the old
frontend `ui/primitives/button.tsx`; the only change is that its Tailwind is written in v4 shorthand
against the `@servd/ui` theme (`bg-brand`, not `bg-[var(--color-brand-primary)]`).

## When to use / not use

- **Use** for any action a user triggers: submit, save, confirm, cancel, add, open a drawer.
- **Do not use** for navigation that is really a link — use **`LinkButton`** (renders an `<a>`, looks
  identical). A button that only navigates silently breaks middle-click / cmd-click / open-in-new-tab.
  A `Button` is still right when the click is an action that happens to route (e.g. "Continue" after a
  mutation).
- **Do not** wrap a `Button` in extra Tailwind to tweak its spacing or color — if you need a variant
  that doesn't exist, add it here, don't patch it from the outside.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `primary` | `primary` = brand CTA; `secondary` = outlined; `danger` = destructive; `ghost` = low-emphasis. |
| `size` | `'lg' \| 'md' \| 'sm'` | `md` | `lg` = 44px (full-page states); `md` = 38px tall; `sm` = 32px for dense rows/toolbars. |
| `weight` | `'semibold' \| 'medium'` | `semibold` | **(RFC #4)** `medium` matches the old `PillButton` (45 call sites, e.g. `features/owner/screen/settings/shared.tsx:195`). The shape is already a pill, so weight was the real gap. |
| `loading` | `boolean` | `false` | Shows a spinner, sets `aria-busy`, and disables the button. |
| `leftIcon` / `rightIcon` | `ReactNode` | — | Icons flanking the label; hidden while `loading`. |
| `fullWidth` | `boolean` | `false` | Stretches to the parent width. |
| `iconOnly` | `boolean` | `false` | **(RFC #4)** Square (width = height, no horizontal padding); `children` is the single icon. When `true`, **`aria-label` is type-required** (no visible text to name it). Absorbs the old `CloseButton` (`features/customer/screen/parts/menu-overlays.tsx:94`, 3 sites) + the icon-only close buttons in overlays. |
| `disabled` | `boolean` | — | Also implied by `loading`. |

Plus every native `<button>` attribute (`type`, `onClick`, `form`, …) via `...rest`.

`ButtonProps` is a union: when `iconOnly: true`, TypeScript requires `aria-label`
(`IconOnlyButtonProps`); otherwise `aria-label` is optional (`LabelledButtonProps`). `Button` and
`LinkButton` share one `buttonClasses(...)` helper so their visuals can never drift (RFC #4 §2.5).

## States

`default` · `hover` · `active` · `focus-visible` (2px brand ring, offset) · `loading` (spinner +
disabled) · `disabled` (50% opacity, not-allowed cursor).

## Examples

```tsx
import { Button } from '@servd/ui'

<Button variant="primary" onClick={save}>Save changes</Button>
<Button variant="secondary" size="sm" leftIcon={<Plus size={14} />}>Add item</Button>
<Button variant="danger" loading={deleting}>Delete table</Button>
<Button variant="ghost" fullWidth>Maybe later</Button>
```

## Do / Don't

- ✅ `<Button variant="danger">Delete</Button>`
- ✅ `<Button loading={saving}>Save</Button>`
- ❌ `<button className="bg-[var(--color-brand-primary)] rounded-full px-4 …">Save</button>`
  — this is exactly the raw-Tailwind screen code the rebuild deletes.
- ❌ `<Button className="mt-4 bg-red-500">` — don't override styling from the outside; add a prop.
