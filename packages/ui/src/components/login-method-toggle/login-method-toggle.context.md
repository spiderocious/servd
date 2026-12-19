---
name: LoginMethodToggle
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: value, type: "'email' | 'phone'", default: undefined }
  - { name: onChange, type: "(value: 'email' | 'phone') => void", default: undefined }
states: [email, phone]
depends_on: []
tokens:
  - --color-page-bg
  - --color-panel-bg
  - --color-text-primary
  - --color-text-muted
  - --radius-pill
---

## What it is

A two-option segmented control for choosing the login identifier: **Email** or **Phone number**. The
selected segment lifts onto a white pill with a soft shadow.

## When to use / not use

- **Use** at the top of a login/sign-up form to switch the identifier field.
- A backend auth redesign may later negotiate methods server-side — until then this is a client toggle.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `'email' \| 'phone'` | — | Current selection (controlled). |
| `onChange` | `(value) => void` | — | Fires on segment click. |

## States

`email` · `phone`.

## Examples

```tsx
import { LoginMethodToggle, type LoginMethod } from '@servd/ui'

const [method, setMethod] = useState<LoginMethod>('email')
<LoginMethodToggle value={method} onChange={setMethod} />
```

Call sites: `design-system-screen.tsx` (thin usage — old component is the contract).

## Do / Don't

- ✅ controlled `value` + `onChange`.
- ❌ don't add methods here — method availability is a backend/auth-redesign decision.
