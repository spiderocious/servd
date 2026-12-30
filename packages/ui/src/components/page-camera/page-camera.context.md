---
name: PageCamera
kind: component
status: stable
audience: [owner]
figma: TBD
since: 0.5.0
props:
  - { name: title, type: string, default: undefined }
  - { name: onCapture, type: "(file: File) => void", default: undefined }
  - { name: onDone, type: "() => void", default: undefined }
  - { name: onClose, type: "() => void", default: undefined }
  - { name: count, type: number, default: undefined }
  - { name: lastPreview, type: "string | null", default: undefined }
  - { name: onUnavailable, type: "(reason: 'denied' | 'unsupported') => void", default: undefined }
states: [starting, ready, "page in view", flash, unavailable]
depends_on: []
tokens:
  - --color-brand
  - --color-positive
---

## What it is

The in-app page camera of the AI-Snap phone flow (Figma 6060:31452): a full-screen back-camera viewfinder with a dashed
page guide, an advisory on-device "Whole page in view. Hold still" hint, a flash toggle where the device supports a
torch, a shutter, a thumbnail with a count badge and "Done (N)". It also serves the QR "Snap with your phone" page.

## When to use / not use

- **Use** to photograph menu pages on a phone. Needs **HTTPS** and a user gesture (iOS); if the camera can't open it
  calls `onUnavailable` and the host shows a file picker instead.
- **Not** for video or scanning QR codes.

## Behavior

- The stream is requested with `facingMode: environment` and stopped on unmount.
- Hint = brightness + edge detail + stillness over the guide area, sampled ~4×/s on a tiny canvas (see `page-detect.ts`);
  advisory only — the shutter is never blocked.
- Torch is shown only when `track.getCapabilities().torch` is true; a refusal hides it.
