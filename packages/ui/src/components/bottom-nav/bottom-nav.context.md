---
name: BottomNav
kind: component
status: stable
audience: [owner]
figma: "Tab bar" (5 variants · 2042:7047, 2042:6963, 2042:6991 …) — figma-sync
since: 0.1.0
props:
  - { name: items, type: "BottomNavItem[]", default: undefined }
  - { name: label, type: string, default: "Primary" }
  - { name: className, type: string, default: undefined }
states: [default, active-item, with-badge, action-item]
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

The phone bottom tab bar for the owner console: an icon + label per tab, the active tab in brand, an
optional destructive count badge on the icon, and a safe-area inset so it clears the home indicator on
notched phones. Each item is an anchor (`href`) so routing + open-in-new-tab work, or a button
(`onClick`) for action tabs — e.g. a "More" tab that opens an overflow sheet. `aria-current="page"` on
the active tab.

## When to use / not use

- **Use** as the fixed bottom nav in the owner app shell on mobile (`Home · Orders · Menus · Tables · More`).
- **Don't** use in the waiter app — it has its own `WaiterTabBar` (button-only, different tab model).
- **Don't** use on tablet/desktop — the owner shell renders its sidebar there.

## Notes

This is the generalized bottom bar the `WaiterTabBar` note anticipated ("promote to a generic BottomNav
only if a 2nd app grows a bottom bar"); the owner console is that second app. The `h-[60px]` + `flex-1`
items give ≥44px tap targets.
