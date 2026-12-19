---
name: Divider
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.3.0
props:
  - { name: orientation, type: "'horizontal' | 'vertical'", default: "horizontal" }
  - { name: label, type: string, default: undefined }
  - { name: className, type: string, default: undefined }
states: [horizontal, vertical, "with label"]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-text-muted
---

## What it is

A 1px rule. Horizontal (full-width `<hr>`) or vertical (full-height); an optional centered label splits a
horizontal rule (e.g. "OR" between auth methods). The smallest ledger gap — a token-only primitive so
screens stop hand-rolling `h-px bg-border`.

## When to use / not use

- **Use** to separate sections or items with a hairline, or a labelled "OR" separator.
- **Do not** use it for spacing alone (use a layout `gap`/`Spacer`).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal` | Vertical uses `self-stretch`; place in a flex row. |
| `label` | `string` | — | Centered label (horizontal only), e.g. "OR". |

## Behavior

- Plain horizontal → `<hr>`; labelled → a flex row with two rules and centered text; vertical → a `w-px`
  span with `aria-orientation`. Color is `bg-border`.
