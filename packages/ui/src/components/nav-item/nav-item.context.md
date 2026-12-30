---
name: NavItem
kind: component
status: stable
audience: [owner, waiter, kitchen, admin]
figma: "Nav item" (10 variants · 159:6292, 159:6308, 159:6326 …) — figma-sync
since: 0.1.0
props:
  - { name: icon, type: ReactNode, default: undefined }
  - { name: label, type: string, default: undefined }
  - { name: badge, type: "number | string | ReactNode", default: undefined }
  - { name: state, type: "'default' | 'hover' | 'active'", default: "default" }
  - { name: collapsed, type: boolean, default: false }
  - { name: hasSubnav, type: boolean, default: false }
  - { name: as, type: "'button' | 'a'", default: "button" }
  - { name: href, type: string, default: undefined }
states: [default, active, collapsed, with-badge, has-subnav]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-text-primary
  - --color-text-muted
  - --color-action-ghost-hover
  - --color-border-focus
  - --radius-pill
  - --color-tooltip-bg
  - --color-text-on-dark
---

## What it is

A single item in the app's side navigation: an icon, a label, an optional count `badge`, and an
`active` state with the brand treatment. Supports a `collapsed` rail (icon only) and renders as a
`button` or an `a`. In the shells it's typically wrapped in a router `NavLink`.

## When to use / not use

- **Use** for the primary side-nav items in the owner/waiter/kitchen/admin shells.
- **Use** `WaiterTabBar` for the waiter bottom tab bar (a different pattern).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | `ReactNode` | — | 16px leading icon (required). |
| `label` | `string` | — | Item label (hidden when `collapsed`). |
| `badge` | `number \| string \| ReactNode` | — | Trailing pill: a count (`99+` above 99), a label (e.g. "New"), or a custom node. Light `badge-bg` with brand text. |
| `state` | `default\|hover\|active` | `default` | `active` → neutral nav-active pill + semibold label + `aria-current`/`aria-pressed`. |
| `collapsed` | `boolean` | `false` | Icon-only rail mode. The label moves to `aria-label` and a styled hover/focus tooltip (shown to the right, `tooltip-bg`), so the icon-only item stays legible and named. |
| `hasSubnav` | `boolean` | `false` | Reserves trailing space for a sub-nav chevron. |
| `as` / `href` | `'button'\|'a'` / `string` | `button` | Render as a link. |

## States

`default` · `active` (neutral `nav-item-active` pill + semibold label) · `collapsed` · `with-badge` · `has-subnav`.

## Examples

```tsx
import { NavItem } from '@servd/ui'

// frontend/src/features/owner/layout/owner-shell.tsx (wrapped in a NavLink)
<NavItem
  icon={item.icon}
  label={item.label}
  badge={item.badge}
  state={isActive ? 'active' : 'default'}
  hasSubnav={'hasSubnav' in item}
/>
```

**API note:** `hasSubnav` folds the `className={'hasSubnav' in item ? 'pr-[36px]' : undefined}` the
owner shell was hand-rolling — so screens reserve the sub-nav space via a prop, not raw Tailwind.

Call sites: `owner/layout/owner-shell.tsx`, `waiter/layout/waiter-shell.tsx`, `design-system-screen.tsx`.

## Do / Don't

- ✅ `<NavItem icon={<Home />} label="Dashboard" state="active" />`
- ❌ `<NavItem className="pr-[36px]">` — use `hasSubnav`.
