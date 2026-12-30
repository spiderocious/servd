---
name: ContactSupportDialog
kind: component
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: https://www.figma.com/design/gjGVfmZju4aCYscmvtoOMX/Servd---MCP-enabled?node-id=6122-19193
since: 0.4.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: onSubmit, type: "(values: ContactSupportValues) => Promise<{ ref: string; id?: string }>", default: undefined }
  - { name: onUpload, type: "(file: File) => Promise<string>", default: undefined }
  - { name: defaultName, type: string, default: "''" }
  - { name: defaultContact, type: string, default: "''" }
  - { name: repliesInApp, type: boolean, default: "false" }
  - { name: onViewConversation, type: "(ticketId: string) => void", default: undefined }
  - { name: contextLine, type: string, default: undefined }
  - { name: topics, type: "ReadonlyArray<SupportTopic>", default: DEFAULT_SUPPORT_TOPICS }
states: [form, sending, error, sent]
depends_on: [Modal, Drawer, Button, Input, Select, Textarea, FormField]
tokens:
  - --color-brand
  - --color-page-bg
  - --color-border-subtle
  - --color-text-muted
---

## What it is

The "Contact support" flow: name, email or phone, topic, what happened, up to 3 screenshots (PNG/JPG, 10 MB
each), the auto-attached error details, then a **Message sent** confirmation with a reference (`SV-2481`).
A centred 560px dialog from `md` up; a bottom sheet on phone.

## When to use

Behind every "Contact support" / "Help & report a problem" entry and the 404 / error pages. It is
presentational — the app passes `onSubmit` (and `onUpload` when signed in; omit it signed out and the
attachments block is hidden). Because it does no networking it also works inside an `ErrorBoundary`.
