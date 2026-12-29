---
name: QrArt
kind: component
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2165:13952
since: 0.8.0
props:
  - { name: value, type: "string" }
  - { name: size, type: "number", default: "156" }
  - { name: color, type: "string", default: "#1E3A8A" }
  - { name: logo, type: "boolean", default: "false" }
  - { name: logoText, type: "string", default: "S" }
  - { name: logoUrl, type: "string | null", default: "null" }
  - { name: label, type: "string", default: "QR code" }
  - { name: className, type: "string" }
states: [default, with-logo]
depends_on: []
tokens: []
---

## What it is
The **branded** table QR: a real scannable code drawn as SVG with rounded finder eyes, a custom colour and an
optional centre logo tile (error correction is raised to `H` when the logo is on). Also exports
`buildQrCardSvg`, the pure string builder behind "Download PNG/SVG" and "Print".

## When to use / not use
- Use for the QR guests scan at a table.
- Don't use for secrets / scanner-grade dark-on-white (2FA) — that is `QrCode`.

## Props
`value` (the URL), `size`, `color` (`#RRGGBB`), `logo`, `logoText`, `logoUrl` (business logo image; falls back to the glyph), `label`.

## States
default, with-logo.

## Examples
```tsx
<QrArt value={url} color="#1E3A8A" logo />
```

## Do / Don't
- ✅ Keep strong contrast between `color` and the (light) surface behind it.
- ❌ Don't put it on a dark background — it will not scan.
