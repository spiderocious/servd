---
name: WaiterTabBar
kind: component
status: stable
audience: [waiter]
figma: "Waiter tab bar" (4 variants · 6006:2116, 6006:2097, 6006:2059 …) — figma-sync
since: 0.1.0
props:
  - { name: tabs, type: "WaiterTabItem[]", default: undefined }
  - { name: activeTab, type: string, default: undefined }
  - { name: onTabChange, type: "(id: string) => void", default: undefined }
states: [default, active-tab, with-badge]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-border-focus
  - --color-brand-primary
  - --color-text-muted
  - --color-action-destructive
---

## What it is

The bottom tab bar for the waiter app: an icon + label per tab, an optional destructive count badge on
the icon, and the active tab in brand. `aria-current="page"` on the active tab.

## When to use / not use

- **Use** as the fixed bottom nav in the waiter app shell.
- For the owner/admin side nav use `NavItem`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tabs` | `WaiterTabItem[]` | — | `{ id, label, icon, badge? }`. |
| `activeTab` | `string` | — | The active tab's `id`. |
| `onTabChange` | `(id) => void` | — | Fires on tab press. |

## States

`default` · `active-tab` (brand) · `with-badge` (count chip, `99+` above 99).

## Examples

```tsx
import { WaiterTabBar } from '@servd/ui'

<WaiterTabBar
  tabs={[{ id: 'calls', label: 'Calls', icon: <Bell />, badge: 3 },
         { id: 'tables', label: 'Tables', icon: <Grid /> }]}
  activeTab={active} onTabChange={setActive}
/>
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ size the tab icons consistently (~20–24px).
- ❌ don't put more than ~5 tabs — they share the width equally.
