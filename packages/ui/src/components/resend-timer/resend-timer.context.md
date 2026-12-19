---
name: ResendTimer
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: secondsLeft, type: number, default: undefined }
  - { name: onResend, type: "() => void", default: undefined }
states: [counting, ready]
depends_on: []
tokens:
  - --color-text-muted
  - --color-brand-primary
---

## What it is

The "Didn't get it? Resend in m:ss" line under an OTP input. While `secondsLeft > 0` it shows the
countdown; at `0` it becomes a "Resend code" link.

## When to use / not use

- **Use** beneath `OtpInput` on the verify-code screen.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `secondsLeft` | `number` | — | Countdown; `<= 0` enables the link. |
| `onResend` | `() => void` | — | Fires when the link is clicked. |

## States

`counting` (m:ss shown) · `ready` (Resend link).

## Examples

```tsx
import { ResendTimer } from '@servd/ui'

<ResendTimer secondsLeft={secs} onResend={resend} />
```

Call sites: `enter-code-screen.tsx`, `design-system-screen.tsx`.

## Do / Don't

- ✅ drive `secondsLeft` from a timer in the screen.
- ❌ don't format the time yourself — pass raw seconds.
