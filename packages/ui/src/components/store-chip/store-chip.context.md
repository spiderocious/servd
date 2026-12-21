---
name: StoreChip
kind: component
status: stable
audience: [guest]
figma: 105:21862
since: 0.9.0
props:
  - { name: label, type: string, default: undefined }
  - { name: active, type: boolean, default: "false" }
  - { name: icon, type: ReactNode, default: undefined }
  - { name: trailingIcon, type: ReactNode, default: undefined }
  - { name: size, type: "'sm' | 'md'", default: "md" }
  - { name: onClick, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [idle, active, hover]
depends_on: []
tokens: [--color-page-bg, --color-brand-primary, --color-text-primary, --color-nav-item-active]
---

## What it is
The storefront category chip: a borderless pill (40px desktop / 24px phone) with an optional leading icon;
active = brand fill. Guest-only; `CategoryPill` stays for the owner/waiter apps.

## Props
`label`, `active`, `icon`/`trailingIcon` (16px slots), `size` (`md` 40px · `sm` 24px phone), `onClick`.

## States
idle · hover (nav-item-active tint) · active (brand fill, white text).
