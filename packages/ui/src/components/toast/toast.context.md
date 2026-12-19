---
name: Toast
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: "ServdToast 2144:1417"
since: 0.1.0
props:
  - { name: type, type: "'success' | 'error' | 'info'", default: "'success'" }
  - { name: message, type: string, default: undefined }
  - { name: action, type: "{ label: string; onClick: () => void }", default: undefined }
  - { name: onDismiss, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [success, error, info, "with action"]
depends_on: []
tokens:
  - --color-toast-bg
  - --color-toast-fg
  - --shadow-toast
---

## What it is

The Servd toast surface: a status glyph (success / error / info), a message, an optional inline action
button, and an optional dismiss button. Dark pill by default; themed entirely by the `--color-toast-*`
tokens + `shadow-toast`. Ships with `ToastProvider` + `useToast` for the live queue.

## When to use / not use

- **Use** via `useToast().toast(message, variant)` for transient confirmations and errors.
- For a persistent inline message use `Banner`; for a blocking decision use `ConfirmDialog`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `'success'\|'error'\|'info'` | `'success'` | Sets the glyph and the a11y role (`error` → `alert`/assertive). |
| `message` | `string` | — | Body text. |
| `action` | `{ label, onClick }` | — | Optional inline action button. |
| `onDismiss` | `() => void` | — | Renders the ✕ dismiss button when set. |
| `className` | `string` | — | Surface overrides (the provider adds the enter animation + max width). |

## Behavior

`error` toasts use `role="alert"` + `aria-live="assertive"`; others use `role="status"` + `polite`.
`ToastProvider` owns the queue: `toast(message, variant)` pushes one and auto-dismisses after `duration`
(default 3500 ms); toasts stack bottom-right with a `toast-in` enter animation. Ported from the old
frontend `ui/components/toast.tsx` + `@shared/context/toast-context`; same design + behavior, Tailwind v4
shorthand, imported image icons → `@icons` glyphs (no bundled assets), and the provider lifted into
`@servd/ui` so every app shares one `useToast`.
