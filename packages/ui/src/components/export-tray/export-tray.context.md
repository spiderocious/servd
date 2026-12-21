---
name: ExportTray
kind: component
status: beta
audience: [owner]
figma: TBD
since: 0.6.0
props:
  - { name: items, type: "ReadonlyArray<ExportTrayItem>", default: undefined }
  - { name: onDownload, type: "(id: string) => void", default: undefined }
  - { name: onDismiss, type: "(id: string) => void", default: undefined }
  - { name: onCancel, type: "(id: string) => void", default: undefined }
  - { name: onClearFinished, type: "() => void", default: undefined }
  - { name: className, type: string, default: undefined }
states: [hidden, preparing, ready, failed, open-sheet, open-modal]
depends_on: [Drawer, Modal, Button, Badge, Spinner, ProgressBar]
tokens: [--color-tooltip-bg, --color-text-on-dark, --shadow-modal, --radius-pill]
---

## What it is
The floating export indicator: a dark pill (Figma 114:26211 / 114:26232) fixed bottom-right on desktop and above the phone bottom nav, summarising in-flight/finished exports with a "View" action that opens the full list — a bottom sheet on phone (via `Drawer`, 90dvh max, scrolls) and a centered modal on tablet/desktop.

## When to use / not use
- Use once per app shell, fed from `useExportJobs()` (`@servd/api`), for long-running server exports.
- Not for transient feedback (use `Toast`) or per-button loading (use `Button loading`).

## Props
`items` (newest first; empty hides the tray), `onDownload`/`onDismiss`/`onCancel` per id (Cancel shows on unfinished rows), `onClearFinished` for the footer + pill dismiss.

## States
Hidden (no items) · preparing (spinner, "Preparing …") · ready / failed summary with a dismiss X · open as sheet (phone) or modal (md+). In-flight rows show a progress bar + stage line from the server (`stage`/`progress`: retrieving → processing → generating → awaiting download); the pill shows the % when one export is running.

## Examples
```tsx
<ExportTray items={items} onDownload={download} onDismiss={dismiss} onClearFinished={clearFinished} />
```

## Do / Don't
- ✅ Mount once in the shell; keep data + persistence in `@servd/api`.
- ❌ Don't import `@servd/api` here (ui → core only) or render one per screen.
