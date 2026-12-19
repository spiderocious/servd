---
name: DateRangePicker
kind: component
status: stable
audience: [owner, admin]
figma: TBD
since: 0.3.0
props:
  - { name: value, type: string, default: undefined }
  - { name: onChange, type: "(value: string) => void", default: undefined }
  - { name: options, type: "DateRangeOption[]", default: "Today / Last 7 / Last 30 / This month" }
  - { name: rangeLabel, type: string, default: undefined }
  - { name: withIcon, type: boolean, default: "true" }
  - { name: className, type: string, default: undefined }
states: [closed, open, "with resolved range label"]
depends_on: [Menu]
tokens:
  - --color-border-subtle
  - --color-page-bg
  - --color-text-primary
  - --color-text-muted
---

## What it is

A pill trigger that opens a `Menu` of **preset date ranges**. Built from the real range pickers in
`owner-dashboard-screen.tsx:31` and `owner-orders-screen.tsx:382`. Real screens pick presets (Today /
Last 7 / Last 30 / This month) and show the resolved span as a label (`report-ui.tsx:73`); there is no
two-calendar custom-range picker in the old app, so this ships presets only.

## When to use / not use

- **Use** on dashboards, orders, and reports to pick a reporting window.
- **Do not** expect a day-grid calendar — a custom-range calendar is a deferred follow-up (flag if a
  screen needs arbitrary start/end dates). Do not use for a general single-select (that's `Select`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string` | — | Selected range value. |
| `onChange` | `(value) => void` | — | Selection callback. |
| `options` | `DateRangeOption[]` | Today/7d/30d/mtd | `{ value, label }[]`. |
| `rangeLabel` | `string` | — | Resolved span shown after the label, e.g. `28 Nov – 4 Dec`. Presentational — the picker does not compute dates. |
| `withIcon` | `boolean` | `true` | Leading clock glyph. |

## Behavior

- The popover is a `Menu` with `positioning="fixed"`, so it escapes toolbar overflow and flips/closes on
  scroll like every fixed menu; the selected preset shows the `menuitemradio` check.
- Presentational: emits `onChange(value)`; the consumer resolves the value to actual dates and passes the
  resolved span back as `rangeLabel` if it wants to show it.
