---
name: QrStage
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2165:13947
since: 0.8.0
props:
  - { name: value, type: "string" }
  - { name: colour, type: "string" }
  - { name: logo, type: "boolean" }
  - { name: frame, type: "QrFrame" }
  - { name: cta, type: "string" }
  - { name: caption, type: "string" }
  - { name: link, type: "string" }
  - { name: onEdit, type: "() => void" }
  - { name: editLabel, type: "string", default: "Edit QR code" }
  - { name: className, type: "string" }
states: [none, card, tent, sticker]
depends_on: [QrArt]
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-text-primary
  - --color-text-muted
---

## What it is
The live preview of a table's QR card on a dotted stage: framed card with call-to-action, the branded code,
the table name and link. The frame (`none | card | tent | sticker`) changes the card's chrome.

## When to use / not use
- Use wherever a table's QR is previewed or reviewed (create flow, view QR, details modal).
- Don't use as the downloadable artwork — use `buildQrCardSvg` so the output is vector.

## Props
`value`, `colour`, `logo`, `frame`, `cta`, `caption`, `link`, optional `onEdit` (shows the pencil button).

## States
none (bare code), card, tent (brand base band), sticker (brand border).

## Examples
```tsx
<QrStage value={url} colour="#1E3A8A" logo frame="card" cta="Scan to order & pay" caption="Table 8" link="getservd.io/m/t8" />
```

## Do / Don't
- ✅ Feed it the same options you pass to `buildQrCardSvg` so preview and print match.
- ❌ Don't change the stage's light background — the code must stay dark-on-light to scan.
