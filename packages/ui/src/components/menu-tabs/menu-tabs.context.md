---
name: MenuTabs
kind: component
status: stable
audience: [guest]
figma: TBD
since: 0.10.0
props:
  - { name: menus, type: "MenuTab[]", default: undefined }
  - { name: activeId, type: string, default: undefined }
  - { name: onSelect, type: "(id: string) => void", default: undefined }
  - { name: hint, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [several menus, one menu with a schedule hint, one always-on menu (renders nothing)]
depends_on: []
tokens: [--color-brand-primary, --color-text-primary, --color-text-muted, --color-border-subtle, --font-display]
---

## What it is
The guest's menu switcher. Several menus can be live on one table at once (Lunch, Drinks, Desserts…); this
is the tab strip that switches between them (display-face tabs, brand underline on the active one, a swipe
strip on phone) plus a small "Served Mon to Fri · 11am to 4pm" line for the active menu when it has a schedule.

## Props
`menus` (`{id, name}`), `activeId`, `onSelect`, optional `hint` (the active menu's schedule wording).
Renders nothing when there is a single always-on menu.

## States
several menus · single scheduled menu (hint only) · single always-on (nothing).
