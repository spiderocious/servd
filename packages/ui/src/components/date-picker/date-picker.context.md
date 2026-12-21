---
name: DatePicker
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.5.0
props:
  - { name: value, type: "string | null", default: undefined }
  - { name: onChange, type: "(iso: string) => void", default: undefined }
  - { name: minDate, type: string, default: undefined }
  - { name: maxDate, type: string, default: "today" }
  - { name: placeholder, type: string, default: "Pick a date" }
  - { name: align, type: "'start' | 'end'", default: "end" }
  - { name: label, type: string, default: "Choose a date" }
  - { name: className, type: string, default: undefined }
states: [closed, open, "day selected", "with min/max bounds", "future days disabled"]
tokens:
  - --color-border
  - --color-panel-bg
  - --color-page-bg
  - --color-text
  - --color-text-muted
  - --color-brand
---

# DatePicker

A pill trigger that opens a single-month calendar popover to pick one day (ISO `YYYY-MM-DD`). A fresh
build in the house style of the landing-page booking calendar (month header + prev/next chevrons,
Mon–Sun grid, the selected day filled with the brand color), rebuilt tokens-only against the design
system.

Used by the owner **Orders** board's date filter (note-2 #30) — the board shows one day's orders, so
a single-day picker (not a range) is the right control there.

- Days outside `[minDate, maxDate]` are disabled. `maxDate` defaults to **today**, so a future day
  can't be picked (an orders-history filter never looks forward).
- The panel is **portalled with fixed positioning** so it escapes toolbar / overflow clipping, flips
  above when there's no room below, and closes on outside-click / scroll / resize / Escape.
- **Keyboard**: arrow keys move between days (wrapping across weeks and months, skipping disabled
  days and stopping at the range bounds); Enter/Space picks the focused day; Escape closes.

`value` is `null` when nothing is picked (the trigger shows `placeholder`). `onChange` is called with
the chosen ISO day; the popover then closes.
