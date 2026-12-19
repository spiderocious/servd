---
name: Overlay
kind: service
status: stable
audience: [owner, kitchen, waiter, guest, admin]
figma: TBD
since: 0.2.0
props:
  - { name: "Overlay.confirm", type: "(opts: ConfirmOptions) => Promise<boolean>", default: undefined }
  - { name: "Overlay.open", type: "(render, opts?: SheetOptions) => OverlayHandle", default: undefined }
  - { name: "Overlay.sheet", type: "(render, opts?) => OverlayHandle", default: undefined }
  - { name: "Overlay.dismissAll", type: "() => void", default: undefined }
  - { name: "OverlayHost", type: "() => JSX (mount once at app root)", default: undefined }
states: [idle, "one overlay", stacked]
depends_on: [ConfirmDialog, Modal, Drawer]
tokens: []
---

## What it is

An imperative overlay launcher. `Overlay` is a module-level singleton that raises a `ConfirmDialog`,
`Modal`, or `Drawer` from anywhere — event handlers, a mutation's `onError`, a route guard, a socket
event, non-React code — without threading open-state through components. `<OverlayHost />` is the single
component that renders whatever is queued.

It is two files by design (RFC #4 §3.2):
- **`overlay-service.ts`** — the PURE store. Imports no React runtime and no component (the `ReactNode`
  *type* + option types only). It knows *that* a confirm was requested; not *how* it looks.
- **`overlay-host.tsx`** — the ONLY file that maps an entry → a real `ConfirmDialog`/`Modal`/`Drawer`.
  Swap a component and only the host changes.

## Why

Screens thread **62** `useState(open/show)` instances today. The service collapses the common case to:

```ts
if (await Overlay.confirm({ title: 'Cancel this call?', destructive: true })) {
  await cancelCall()
}
```

## API

| Call | Returns | Notes |
|---|---|---|
| `Overlay.confirm(opts)` | `Promise<boolean>` | `ConfirmOptions = { title; message?; confirmLabel?; cancelLabel?; destructive? }`. Resolves `true` ONLY on explicit confirm; scrim / Escape / Cancel → `false`. `destructive` → `ConfirmDialog`'s danger register. |
| `Overlay.open(render, opts?)` | `OverlayHandle` | `render(dismiss)` → `ReactNode`; opens in a `Modal` (default) or `Drawer` per `SheetOptions = { title?; surface?: 'modal'\|'drawer'; side?: 'right'\|'bottom'; dismissible? }`. |
| `Overlay.sheet(render, opts?)` | `OverlayHandle` | `open` with `surface: 'drawer'`. |
| `Overlay.dismissAll()` | `void` | Settles every pending promise to the NEGATIVE answer. |

`OverlayHandle = { dismiss(): void; onDismissed: Promise<void> }` — close from outside (a socket event,
a route change) and await the close.

## Behavior

- **Dismissal is an answer, never an exception.** A dismissed `confirm` resolves `false` (not reject);
  `dismissAll()` settles all pending to `false` — so a caller awaiting a confirm during logout is never
  left hanging and never receives `true`.
- **Resolve-before-remove:** settling resolves the promise *then* removes the entry, so a caller that
  synchronously opens the next overlay doesn't cause an unmount/remount flash.
- **Stacking + Escape order:** entries render in queue order; the host settles close/cancel for the
  **topmost entry only**, so one Escape closes one overlay (a confirm raised from inside a sheet
  dismisses back to the sheet).

## Mounting (Agent-2 / screen-port wiring — NOT done by the library)

Mount `<OverlayHost />` **once per app**, at the app root, inside the theme provider and after the
router outlet. No portal needed (`Modal`/`Drawer`/`ConfirmDialog` already use `fixed inset-0 z-50`).

```tsx
// apps/<app>/src/app.tsx
<ThemeProvider>
  <RouterOutlet />
  <OverlayHost />
</ThemeProvider>
```

## Flagged follow-ups (not built — no proven call site, RFC #4 §3.3)

- **`Overlay.prompt()`** (one-value input dialog): no clear `frontend/` call site collects a single
  value in a modal (the grep hits were order/menu screens, not value prompts). Build it when ≥2 real
  cases appear; it would compose `Input`/`Textarea` the same way.
- **`typedConfirm` / `delayedSend` / `feedback`** (from the hawk reference): no Servd need — omitted.
