---
name: QrCode
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.3.4
props:
  - { name: value, type: "string" }
  - { name: size, type: "number", default: "180" }
  - { name: level, type: "'L' | 'M' | 'Q' | 'H'", default: "M" }
  - { name: margin, type: "number", default: "4" }
  - { name: label, type: "string", default: "QR code" }
  - { name: className, type: "string" }
states: [default]
depends_on: []
tokens: []
---

## What it is

Renders a real, scannable **QR code** for any string as crisp, resolution-independent SVG. It encodes
the payload on-device with `qrcode-generator` (pure JS, no network) and draws the dark modules as a
single `<path>` on a white field.

Because the value never leaves the device, it is safe for secrets — the 2FA setup drawer passes it the
`otpauth://` URI so the TOTP secret is never sent to an external QR service.

## When to use / not use

- **Use** to show a scannable code: the 2FA authenticator-app `otpauth://` URI, a table's guest URL.
- **Don't** use the `QrCode` *icon* (from `@icons`) when you need a code that actually scans — that's a
  decorative glyph. This component is the real thing.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string` | — | The payload to encode. |
| `size` | `number` | `180` | Rendered square size in px; the SVG scales to it. |
| `level` | `'L' \| 'M' \| 'Q' \| 'H'` | `M` | Error-correction level; higher tolerates more damage, denser grid. |
| `margin` | `number` | `4` | Quiet-zone width in *modules* (spec asks for 4). |
| `label` | `string` | `QR code` | Accessible label. The encoded value is never read out (may be secret). |
| `className` | `string` | — | Passthrough. |

## States

`default` — a static code. It is intentionally **dark-on-white at every theme** (QR is read by
contrast); wrap it in a light container so it scans.

## Examples

```tsx
import { QrCode, Box } from '@servd/ui'

<Box bg="panel" radius="card" p={4}>
  <QrCode value={otpauthUri} size={180} label="Scan to set up two-step verification" />
</Box>
```

Call site: owner security tab — the "Set up two-step verification" drawer.

## Do / Don't

- ✅ Keep it on a light/white surface so the contrast scans.
- ❌ Don't tint the modules with a theme color or put it on a dark panel — scanners need dark-on-light.
