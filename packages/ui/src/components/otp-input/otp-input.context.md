---
name: OtpInput
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: length, type: number, default: 6 }
  - { name: value, type: string, default: undefined }
  - { name: onChange, type: "(value: string) => void", default: undefined }
  - { name: disabled, type: boolean, default: false }
  - { name: mask, type: boolean, default: false }
  - { name: error, type: string, default: undefined }
states: [default, filled, error, disabled]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-border-subtle
  - --color-brand-primary
  - --color-negative-fg
  - --color-text-primary
---

## What it is

A one-time-code field: `length` single-digit boxes with full keyboard flow — type to advance,
Backspace to go back, arrow keys, and paste the whole code — plus a hidden
`autocomplete="one-time-code"` field for OS autofill. `error` reddens the borders.

## When to use / not use

- **Use** on the verify-code screen, with `ResendTimer` beneath it.
- For a normal single field use `Input`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `length` | `number` | `6` | Number of digit boxes. |
| `value` | `string` | — | The code so far (controlled). |
| `onChange` | `(value) => void` | — | Fires on every edit/paste. |
| `disabled` | `boolean` | `false` | |
| `error` | `string` | — | Any truthy string reddens the borders + sets `aria-invalid`. |

## States

`default` · `filled` · `error` · `disabled`.

## Examples

```tsx
import { OtpInput } from '@servd/ui'

const [code, setCode] = useState('')
<OtpInput value={code} onChange={setCode} error={wrong ? 'Incorrect code' : undefined} />
```

Call sites: `enter-code-screen.tsx`, `design-system-screen.tsx`.

## Do / Don't

- ✅ control `value`/`onChange`; the component handles focus/paste.
- ❌ don't split the code across fields yourself — pass the whole string.
