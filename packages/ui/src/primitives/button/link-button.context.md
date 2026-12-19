---
name: LinkButton
kind: primitive
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.2.0
props:
  - { name: href, type: string, default: undefined }
  - { name: variant, type: "'primary' | 'secondary' | 'danger' | 'ghost'", default: "primary" }
  - { name: size, type: "'md' | 'sm'", default: "md" }
  - { name: weight, type: "'semibold' | 'medium'", default: "semibold" }
  - { name: leftIcon, type: ReactNode, default: undefined }
  - { name: rightIcon, type: ReactNode, default: undefined }
  - { name: fullWidth, type: boolean, default: false }
  - { name: disabled, type: boolean, default: false }
states: [default, hover, active, focus-visible, disabled]
depends_on: [Button]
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

A navigation control that **looks exactly like `Button`** but **is an `<a>`**. Because it is a real
anchor, it gets middle-click, cmd/ctrl-click (open in new tab), right-click → "copy link address", and
browser status-bar preview for free — all of which an `onClick={() => navigate(...)}` button silently
breaks. It shares the exact visual contract with `Button` through the `buttonClasses(...)` helper, so
the two can never drift (RFC #4 §2.5).

## When to use / not use

- **Use** whenever the control navigates to a URL: top-nav links, "View all", "Back to menu", a CTA
  that goes to another route. Pass the `href` from `ROUTES`. Closes the 74 `navigate()`-on-click
  buttons + 10 `<Link to={ROUTES…}>` styled-as-button call sites across `frontend/src/features`.
- **Do not use** for an action that happens to route after work (a mutation then redirect) — that's a
  `Button` with an `onClick`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `href` | `string` | — | The destination. Omitted/`disabled` → no `href`. |
| `variant` / `size` / `weight` / `fullWidth` / `leftIcon` / `rightIcon` | — | Identical to `Button` (shared helper). |
| `disabled` | `boolean` | `false` | `<a disabled>` isn't valid HTML, so this drops `href`, sets `aria-disabled="true"`, and adds `pointer-events-none`. |

Plus every native `<a>` attribute (`target`, `rel`, `download`, `onClick`, …) via `...rest`.

## Behavior

It is **framework-agnostic**: it renders a plain `<a href>`, NOT a router `<Link>`. The SPA
client-side-navigation binding (intercepting the click for the router) is the screen's concern
(Agent-2 / RFC #3) — the design system must not depend on a router. For an external link, pass
`target="_blank" rel="noopener noreferrer"` like any anchor.

## Examples

```tsx
import { LinkButton } from '@servd/ui'

<LinkButton href={ROUTES.menu} variant="secondary">Back to menu</LinkButton>
<LinkButton href={ROUTES.ownerReports} weight="medium">View reports</LinkButton>
<LinkButton href={ROUTES.help} variant="ghost" disabled>Help (soon)</LinkButton>
```
