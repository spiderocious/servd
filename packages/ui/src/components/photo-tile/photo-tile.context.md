---
name: PhotoTile
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.7.0
props:
  - { name: value, type: "string | null", default: undefined }
  - { name: onFile, type: "(file: File) => void | Promise<void>", default: undefined }
  - { name: onRemove, type: "() => void", default: undefined }
  - { name: uploading, type: boolean, default: "false" }
  - { name: error, type: "string | null", default: undefined }
  - { name: size, type: number, default: "132" }
  - { name: label, type: string, default: "Add photo" }
  - { name: cropperTitle, type: string, default: "Adjust your photo" }
  - { name: cropperSaveLabel, type: string, default: "Save photo" }
  - { name: outputSize, type: number, default: "800" }
  - { name: alt, type: string, default: "Photo" }
  - { name: disabled, type: boolean, default: "false" }
  - { name: className, type: string, default: undefined }
states: [empty, with photo, uploading, error, disabled]
depends_on: [ImageCropper, Spinner]
tokens: [--color-page-bg, --color-border-subtle, --color-brand, --color-text-muted, --color-text-danger, --color-panel-bg, --radius-card]
---

## What it is
A square photo slot for ONE image that is uploaded by the parent — a dish photo. Tap → the `ImageCropper`
opens (bottom sheet on phone, modal on desktop) → the cropped square `File` is handed to `onFile`.
The tile previews it instantly and keeps the preview until the parent's saved `value` catches up.

## When to use / not use
- Use for a single image the user crops and the parent uploads (dish photo in the manual editor and the
  item editor).
- Not for multi-image drops or camera capture (`FileUpload`), or for a bare crop dialog (`ImageCropper`).

## Props
- `value` — the saved photo URL; empty ⇒ dashed "Add photo" state.
- `onFile(file)` — receives the cropped PNG. The PARENT uploads it and handles errors: it must not throw;
  report failure through `error`.
- `uploading` — parent upload in flight: spinner overlay, tile + remove disabled, cropper `busy`.
- `error` — inline failure text under the tile (`role="alert"`).
- `onRemove` — shows a small ✕ on a filled tile; omit to hide it.
- `size`, `label`, `cropperTitle`, `outputSize` (default 800px square), `alt`, `disabled`.

## States
empty · with photo · uploading (spinner, locked) · error (message below) · disabled.

## Examples
```tsx
<PhotoTile
  value={dish.photoUrl}
  uploading={photo.isPending}
  error={photo.errorMessage}
  onFile={(f) => photo.upload(f)}
  onRemove={() => onChange({ photoUrl: null })}
  alt={dish.name || 'dish'}
/>
```
