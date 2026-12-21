---
name: CallWaiterSheet
kind: component
status: stable
audience: [guest]
figma: 2036:1712
since: 0.9.0
props:
  - { name: tableLabel, type: string, default: undefined }
  - { name: reasons, type: "CallReasonOption[]", default: undefined }
  - { name: reasonId, type: "string | null", default: undefined }
  - { name: onReasonChange, type: "(id: string | null) => void", default: undefined }
  - { name: note, type: string, default: undefined }
  - { name: onNoteChange, type: "(note: string) => void", default: undefined }
  - { name: error, type: "string | null", default: undefined }
  - { name: submitting, type: boolean, default: "false" }
  - { name: onSubmit, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
states: [default, reason selected, error, submitting]
depends_on: []
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-brand-primary, --color-brand-primary-muted, --color-nav-item-active, --color-overlay, --font-display]
---

## What it is
"Call a waiter": a grab-handle bottom sheet on phone, a centred card at md+. Title + close, a sentence
naming the table, "What do you need?" single-select reason chips, an optional note, and the brand
"Call waiter" button. Tapping the scrim closes it.

## Props
`tableLabel`, `reasons` (id/label from the backend), `reasonId`/`onReasonChange` (tap again to clear),
`note`/`onNoteChange`, `error`, `submitting`, `onSubmit`, `onClose`.

## States
default · reason selected · error · submitting.
