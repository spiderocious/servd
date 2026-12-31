---
name: AccessDenied
kind: component
status: stable
audience: [owner, kitchen, waiter, admin]
figma: TBD
since: 0.5.0
props:
  - { name: what, type: string, default: undefined }
  - { name: code, type: string, default: undefined }
  - { name: onHome, type: "() => void", default: undefined }
  - { name: onContactSupport, type: "() => void", default: undefined }
states: [default, with-code, with-support]
depends_on: [Button, Box, Center, Stack, Text]
tokens:
  - --color-text-muted
---

## What it is

The calm in-page "you don't have access to this" state, shown INSIDE the app shell (sidebar stays) when a
signed-in person opens a screen their roles don't include (sprint 022, Cosmos). A lock glyph, a sentence,
a "Go home" button, an optional "Contact support" button, and the refusal code (`SV-PERM-ERR-nnnn`) so
support can tell exactly which permission was missing.

## When to use

- A route guard (`RequirePermission`) found the person lacks the screen's view permission.
- Not for a wrong URL (use `ErrorPage variant="not-found"`) and not for a crash (`ErrorPage variant="error"`).

Navigation is injected via `onHome`; the component never imports a router. It is a separate component from
`ErrorPage` on purpose (standing rule: richer variants become their own composable component).
