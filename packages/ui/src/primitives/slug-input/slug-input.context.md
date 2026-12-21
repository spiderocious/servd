---
name: SlugInput
kind: primitive
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#198:50117
since: 0.8.0
props:
  - { name: domain, type: "string" }
  - { name: value, type: "string" }
  - { name: onChange, type: "(value: string) => void" }
  - { name: status, type: "SlugStatus", default: "idle" }
  - { name: statusText, type: "string" }
  - { name: id, type: "string" }
  - { name: placeholder, type: "string" }
  - { name: disabled, type: "boolean", default: "false" }
  - { name: className, type: "string" }
states: [idle, checking, available, taken, invalid, disabled]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-negative-fg
  - --color-brand-primary
  - --color-panel-bg
---

## What it is
A compound "domain | slug" field for a short link, with a trailing availability indicator
(spinner / brand tick / red cross).

## When to use / not use
- Use for a user-chosen short-link slug under a fixed host.
- Don't use for a full URL field — use `Input`.

## Props
`domain` (fixed host text), `value`/`onChange` (the slug), `status` (availability), `statusText`
(announced to screen readers), `id`, `placeholder`, `disabled`, `aria-label`.

## States
idle, checking, available, taken, invalid, disabled.

## Examples
```tsx
<SlugInput domain="getservd.io/m" value={slug} onChange={setSlug} status="available" statusText="Available" />
```

## Do / Don't
- ✅ Sanitise the value (lowercase, no spaces) in the caller's `onChange`.
- ❌ Don't show the tick for an unchecked slug — drive `status` from a real availability check.
