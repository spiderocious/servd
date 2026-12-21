---
name: BrandTile
kind: component
status: stable
audience: [owner, kitchen, waiter, admin]
figma: 2042:7076
since: 0.3.0
props:
  - { name: name, type: string, default: undefined }
  - { name: size, type: "'sm' | 'md' | 'lg'", default: "'md'" }
  - { name: className, type: string, default: undefined }
states: [sm, md, lg]
depends_on: []
tokens:
  - --color-brand-primary
  - --color-text-on-dark
---

## What it is

The brand-filled rounded **square** that marks a business/branch: the brand color with the business
initial in white. `sm` 28 / `md` 40 / `lg` 48.

## When to use / not use

- **Use** for a business/branch identity mark — the mobile top bar, the owner More card, the sidebar
  restaurant switcher.
- **Don't** use for a person/user — that's `Avatar` (circular, two-initial, muted tint).

## Notes

A business reads as a square, single-initial, brand-filled tile; a user reads as a circular avatar.
Keeping them separate components keeps each call site unambiguous.
