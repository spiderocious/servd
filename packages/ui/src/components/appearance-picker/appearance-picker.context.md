---
name: AppearancePicker
kind: component
status: stable
audience: [guest]
figma: 2036:1374
since: 0.3.0
props:
  - { name: value, type: "'light' | 'dark' | 'system'", default: undefined }
  - { name: onChange, type: "(choice) => void", default: undefined }
  - { name: header, type: "'sheet' | 'none'", default: "'sheet'" }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [sheet, popover, light-selected, dark-selected, system-selected]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-text-primary
  - --color-text-muted
  - --color-nav-item-active
  - --font-display
---

## What it is

The guest Light / Dark / System theme chooser. The same option rows render in a mobile bottom sheet
(`header="sheet"`: "Appearance" title + subtitle + ✕) and in a desktop popover (`header="none"`: rows
only). Each row is a selectable card — tinted brand fill + brand border + filled radio when selected.

## When to use / not use

- **Use** behind the guest storefront header's appearance control.
- **Don't** add theme persistence here — the app owns the preference state; this is presentation only.

## Notes

Three choices, not a binary toggle (Figma 2036:1374). The owner/staff apps use a plain toggle button;
only the guest offers the full picker.
