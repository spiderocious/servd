---
name: FileUpload
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.3.0
props:
  - { name: onFiles, type: "(files: File[]) => void", default: undefined }
  - { name: accept, type: string, default: "image/*" }
  - { name: multiple, type: boolean, default: "false" }
  - { name: capture, type: boolean, default: "false" }
  - { name: previews, type: "UploadedPreview[]", default: "[]" }
  - { name: onRemove, type: "(id: string) => void", default: undefined }
  - { name: label, type: string, default: "drag/upload or 'Take a photo'" }
  - { name: hint, type: string, default: undefined }
  - { name: disabled, type: boolean, default: "false" }
  - { name: className, type: string, default: undefined }
states: [idle, "drag over", "with previews", "capture (camera)", disabled]
depends_on: []
tokens:
  - --color-border-subtle
  - --color-page-bg
  - --color-panel-bg
  - --color-brand-primary
  - --color-brand-primary-muted
  - --color-text-primary
  - --color-text-muted
  - --color-text-danger
---

## What it is

A drag-drop image zone with a file picker, thumbnail previews, and a remove affordance. Built from the
`PhotoPicker` in `owner-menu-add-manual-screen.tsx:269`. The **`capture` variant** opens the device
camera (`<input capture>`) for the ai-snap menu-photo flow (`owner-menu-ai-snap-screen.tsx`) — the same
component, not a separate one (per RFC #6 #13).

## When to use / not use

- **Use** for menu-item photos, business logo / avatar upload, and the ai-snap camera capture (`capture`).
- **Do not** put the upload/network logic here — FileUpload emits `onFiles(File[])`; the consumer owns
  the presigned-URL upload, progress, and the `previews` it passes back. Do not use for non-image file
  types without setting `accept` (the UI copy/preview assume images).

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onFiles` | `(files) => void` | — | Fired on drop / pick / capture with the selected `File`s. |
| `accept` | `string` | `image/*` | Picker filter. |
| `multiple` | `boolean` | `false` | Allow multi-select. |
| `capture` | `boolean` | `false` | Open the camera instead of the file browser (ai-snap). |
| `previews` | `UploadedPreview[]` | `[]` | `{ id, url, caption? }[]` — consumer-owned thumbnails. |
| `onRemove` | `(id) => void` | — | Remove a preview; omit to make previews non-removable. |
| `label` / `hint` | `string` | — | Drop-zone prompt + sub-text. |
| `disabled` | `boolean` | `false` | Non-interactive. |

## Behavior

- **Drop, pick, capture** all funnel to `onFiles`. The hidden `<input>` resets its value after change so
  the same file can be re-selected.
- `capture` adds `capture="environment"` so mobile opens the rear camera; harmless on desktop (falls back
  to the file browser).
- **Controlled previews:** FileUpload stores no files — it renders the `previews` the consumer supplies
  (e.g. object URLs or uploaded URLs) and emits `onRemove(id)`.
- Drag-over highlights the zone (`border-brand` + `bg-brand-muted`); everything is token-only.
