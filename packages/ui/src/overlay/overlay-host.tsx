import { useEffect, useState } from 'react'
import { Overlay } from './overlay-service'
import type { OverlayEntry } from './overlay-service'
import { ConfirmDialog } from '../components/confirm-dialog/confirm-dialog'
import { Modal } from '../components/modal/modal'
import { Drawer } from '../components/drawer/drawer'

/**
 * OverlayHost — the single component that renders whatever `Overlay` has queued, mapping each entry to
 * a real `ConfirmDialog` / `Modal` / `Drawer`. This is the ONLY file in the codebase that couples the
 * overlay service to those components (RFC #4 §3.2 lesson 2) — swap a component and only this file
 * changes.
 *
 * ── Mounting (Agent-2 / screen-port wiring; NOT done here) ──
 * Mount exactly once per app, at the app root, inside the theme provider and after the router outlet:
 *
 * ```tsx
 * // apps/<app>/src/app.tsx
 * <ThemeProvider>
 *   <RouterOutlet />
 *   <OverlayHost />   // once, last, so it layers above the app
 * </ThemeProvider>
 * ```
 *
 * No portal: `Modal` / `Drawer` / `ConfirmDialog` already use `fixed inset-0 z-50`, so the host renders
 * inline and they still cover the viewport.
 *
 * ── Stacking + Escape order ──
 * Entries render in queue order. Each underlying overlay attaches its own `window` keydown→Escape
 * listener, so to honor "Escape closes the topmost only" the host settles close/cancel requests ONLY
 * for the topmost entry; a close bubbling from a lower, covered layer is ignored. A confirm raised from
 * inside a sheet therefore dismisses back to the sheet, not through both.
 */
export function OverlayHost() {
  const [entries, setEntries] = useState<readonly OverlayEntry[]>(() => Overlay.snapshot())

  useEffect(() => Overlay.subscribe(setEntries), [])

  const topId = entries.at(-1)?.id ?? null

  return (
    <>
      {entries.map((entry) => (
        <OverlayLayer key={entry.id} entry={entry} isTop={entry.id === topId} />
      ))}
    </>
  )
}

function OverlayLayer({ entry, isTop }: { entry: OverlayEntry; isTop: boolean }) {
  // Only the topmost layer's close/cancel actually settles — a close from a covered layer is ignored,
  // so one Escape dismisses one overlay.
  const settle = (value: boolean) => {
    if (isTop) Overlay.resolveEntry(entry.id, value)
  }

  if (entry.kind === 'confirm') {
    const o = entry.options
    return (
      <ConfirmDialog
        open
        title={o.title}
        description={o.message}
        confirmLabel={o.confirmLabel}
        cancelLabel={o.cancelLabel}
        danger={o.destructive ?? false}
        // Dismissing (scrim / Escape / Cancel) is a "no". A confirm that resolved true on a scrim tap
        // would turn a stray click into an executed, possibly destructive, action.
        onCancel={() => settle(false)}
        onConfirm={() => settle(true)}
      />
    )
  }

  // kind === 'custom' — a Modal (default) or Drawer hosting caller-rendered content.
  const o = entry.options
  const dismissible = o.dismissible ?? true
  const dismiss = () => settle(false)
  const content = entry.render(dismiss)

  if (o.surface === 'drawer') {
    return (
      <Drawer
        open
        title={o.title}
        direction={o.side ?? 'bottom'}
        onClose={dismissible ? dismiss : undefined}
      >
        {content}
      </Drawer>
    )
  }

  return (
    <Modal open title={o.title} onClose={dismissible ? dismiss : undefined}>
      {content}
    </Modal>
  )
}
