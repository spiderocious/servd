---
name: ImageCropper
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.3.0
props:
  - { name: open, type: boolean, default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: onCropped, type: "(file: File) => void | Promise<void>", default: undefined }
  - { name: title, type: string, default: "Adjust your logo" }
  - { name: saveLabel, type: string, default: "Save logo" }
  - { name: accept, type: string, default: "image/png,image/jpeg,image/webp" }
  - { name: outputSize, type: number, default: 512 }
  - { name: fileName, type: string, default: "logo" }
  - { name: busy, type: boolean, default: false }
states: [closed, empty, editing, saving]
depends_on: [Button, Slider, FileUpload, Text]
tokens: [--color-panel-bg, --color-page-bg, --color-border-subtle, --color-brand, --radius-card, --shadow-modal]
---

## What it is
A modal flow to pick an image, zoom/pan it over a fixed **square** crop frame, and export the cropped
region as a `File`. Centered on tablet/desktop; **a bottom sheet on phone** (max 90dvh).

## When to use / not use
- Use when the user must crop/position an image before upload (restaurant logo, avatar).
- Do not use for a plain file pick with no crop — use `FileUpload` directly.

## Props
- `open` / `onClose` — visibility and dismissal (scrim, Escape, Cancel, close all call `onClose`).
- `onCropped(file)` — receives the cropped square `File`; may be async (the dialog shows a saving state
  while it resolves). The consumer owns the upload — this component does no networking.
- `outputSize` — exported square edge in px (re-sampled via canvas). `fileName` — output name (`.png`).
- `busy` — parent-driven disable (e.g. its upload mutation is pending).

## States
- **empty** — no image yet: shows the `FileUpload` drop zone (drag-drop or click).
- **editing** — image loaded: square frame + drag-to-pan + a zoom `Slider`.
- **saving** — awaiting `onCropped` / `busy`: actions disabled, Save shows a spinner.

## Examples
```tsx
import { ImageCropper } from '@servd/ui'

<ImageCropper
  open={open}
  onClose={() => setOpen(false)}
  busy={upload.isPending}
  onCropped={async (file) => { await upload(file); setOpen(false) }}
/>
```

## Do / Don't
- ✅ keep the upload in the consumer (presign/PUT) — pass the result back and close on success.
- ❌ don't put raw crop/`<input type=range>` markup in a screen — compose this.
