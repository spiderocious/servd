---
name: WaiterCallModal
kind: component
status: stable
audience: [guest]
figma: 2036:2063
since: 0.1.0
props:
  - { name: callState, type: "'finding' | 'on_the_way' | 'arrived' | 'late'", default: undefined }
  - { name: tag, type: string, default: undefined }
  - { name: headline, type: string, default: undefined }
  - { name: subtitle, type: string, default: undefined }
  - { name: seconds, type: number, default: "0" }
  - { name: totalSeconds, type: number, default: "180" }
  - { name: steps, type: "WaiterCallStep[]", default: undefined }
  - { name: notice, type: string, default: undefined }
  - { name: primary, type: "WaiterCallAction", default: undefined }
  - { name: onCancel, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [finding, on the way, arrived, taking longer]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-positive-fg
  - --color-nav-item-active
  - --color-text-primary
  - --color-text-muted
---


## What it is
The guest's call-waiter status card (Figma 2036:2063 / 2413 / 2763 / 3108 / desktop 2036:6581): a context chip
("Table 2 · Get the bill") + close, a 140px countdown ring (blue → green check on arrival → amber
"+00:42 over estimate" when late), the headline + sentence, the step timeline (or, when late, an amber
notice), a brand primary button ("Done" / "Call again") and an outline "Cancel request". Centred on a scrim
at every width; max 400px.

## Props
`callState`, `tag`, `headline`, `subtitle`, `seconds` (left, or over when late), `totalSeconds`, `steps`
(`label/subtitle/state done|active|pending`), `notice`, `primary` (`label/onClick/bell`), `onCancel`, `onClose`.

## States
finding · on the way · arrived · taking longer.
