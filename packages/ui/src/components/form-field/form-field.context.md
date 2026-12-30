---
name: FormField
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.1.0
props:
  - { name: label, type: string, default: undefined }
  - { name: htmlFor, type: string, default: undefined }
  - { name: error, type: string, default: undefined }
  - { name: hint, type: string, default: undefined }
  - { name: required, type: boolean, default: undefined }
  - { name: labelAction, type: ReactNode, default: undefined }
  - { name: children, type: ReactNode, default: undefined }
states: [default, with-hint, error, required]
depends_on: []
tokens:
  - --color-text-primary
  - --color-text-muted
  - --color-negative-fg
---

## What it is

The label + control + hint/error wrapper for one form row. Put the control (`Input`, `Select`,
`Textarea`, …) in as `children`; the field renders the `label` above, an optional `hint` below when
valid, and the `error` (with `role="alert"`) when invalid. This is the system's inline-error home —
field validation messages live here, not in toasts.

## When to use / not use

- **Use** to wrap every labelled form control.
- **Pair** `htmlFor` with the control's `id` so the label, hint, and error are wired for a11y.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | — | The field label (required). |
| `htmlFor` | `string` | — | The control's `id`; derives `<id>-hint` / `<id>-error`. |
| `error` | `string` | — | Inline error; replaces the hint, `role="alert"`. |
| `hint` | `string` | — | Helper text shown when there's no error. |
| `required` | `boolean` | — | Adds a required asterisk to the label. |

## States

`default` · `with-hint` · `error` (red message, hint hidden) · `required` (asterisk).

## Examples

```tsx
import { FormField, Input } from '@servd/ui'

// frontend/src/features/auth/screen/login-screen.tsx (and sign-up, checkout)
<FormField label="Email" htmlFor="email" error={emailError}>
  <Input id="email" type="email" error={emailError} />
</FormField>
```

Call sites: `auth/screen/{login,sign-up,checkout}-screen.tsx` (label + htmlFor + error, 16 uses),
`design-system-screen.tsx`.

## Do / Don't

- ✅ wrap each control in a `FormField`; pass the same `error` to both for the red state + message.
- ❌ a hand-rolled `<label>` + error `<p>` in a screen — use `FormField`.
