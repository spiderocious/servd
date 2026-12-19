import type { ReactNode } from 'react'

/**
 * Servd's imperative overlay API — the PURE store.
 *
 * ────────────────────────────────────────────────────────────────────────────
 * PURITY CONTRACT (RFC #4 §3.5): this file imports **no React runtime and no
 * component** — only the `ReactNode` *type* and the option/entry *types* below.
 * It is the seam: the store knows *that* a confirm was requested and its
 * options; it does not know *how* a confirm looks. `<OverlayHost />` (in
 * `overlay-host.tsx`) is the ONLY place that maps an entry to a real
 * `ConfirmDialog` / `Modal` / `Drawer`. Do not add a `.tsx` import here.
 * ────────────────────────────────────────────────────────────────────────────
 *
 * Why a module-level singleton: feature code needs to raise an overlay from an
 * event handler, a mutation's `onError`, a route guard, a socket event — places
 * where rendering `<Modal open={…}>` means threading open-state through
 * components that have no other reason to hold it. The singleton collapses that
 * to one awaited line:
 *
 * ```ts
 * if (await Overlay.confirm({ title: 'Cancel this call?', destructive: true })) {
 *   await cancelCall()
 * }
 * ```
 *
 * A dismissed prompt resolves to the negative answer (`false`) rather than
 * rejecting — the user closing a dialog is an answer, not an exception. Forcing
 * every call site into try/catch to handle "they changed their mind" is how
 * unhandled rejections ship.
 */

/** A live handle to an opened custom overlay, for closing it from outside. */
export interface OverlayHandle {
  /** Close it from outside — a socket event, a route change. */
  dismiss: () => void
  /** Resolves once the overlay has actually closed. */
  onDismissed: Promise<void>
}

export interface ConfirmOptions {
  title: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  /** Renders the confirm button in the danger register. */
  destructive?: boolean
}

export interface SheetOptions {
  title?: string
  /** `modal` → centered dialog; `drawer` → side/bottom sheet. Default `modal`. */
  surface?: 'modal' | 'drawer'
  /** Drawer edge when `surface: 'drawer'`. Default `bottom`. */
  side?: 'right' | 'bottom'
  /** Whether scrim/Escape can dismiss it. Default true. */
  dismissible?: boolean
}

export type OverlayEntry =
  | {
      id: string
      kind: 'confirm'
      options: ConfirmOptions
      resolve: (value: boolean) => void
    }
  | {
      id: string
      kind: 'custom'
      options: SheetOptions
      render: (dismiss: () => void) => ReactNode
      resolve: (value: boolean) => void
    }

type Listener = (entries: readonly OverlayEntry[]) => void

class OverlayStore {
  private entries: OverlayEntry[] = []
  private listeners = new Set<Listener>()
  private counter = 0

  /** Subscribe to the queue; returns an unsubscribe fn. Used by `<OverlayHost />`. */
  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  /** The current queue (for the host's initial render). */
  snapshot(): readonly OverlayEntry[] {
    return this.entries
  }

  private emit(): void {
    const frozen = [...this.entries]
    this.listeners.forEach((listener) => listener(frozen))
  }

  private push(entry: OverlayEntry): void {
    this.entries = [...this.entries, entry]
    this.emit()
  }

  private nextId(kind: string): string {
    this.counter += 1
    return `overlay-${kind}-${this.counter}`
  }

  /**
   * Settle and remove one entry. Resolve BEFORE removing: a caller awaiting the
   * promise may synchronously open the next overlay, and removing first would
   * briefly unmount/remount the stack.
   */
  private settle(id: string, value: boolean): void {
    const entry = this.entries.find((candidate) => candidate.id === id)
    if (!entry) return
    entry.resolve(value)
    this.entries = this.entries.filter((candidate) => candidate.id !== id)
    this.emit()
  }

  /** Called by the host when the user answers or dismisses an entry. */
  resolveEntry(id: string, value: boolean): void {
    this.settle(id, value)
  }

  /** Ask a yes/no question. Resolves `true` ONLY on an explicit confirm; dismissal → `false`. */
  confirm(options: ConfirmOptions): Promise<boolean> {
    const id = this.nextId('confirm')
    return new Promise<boolean>((resolve) => {
      this.push({ id, kind: 'confirm', options, resolve })
    })
  }

  /**
   * Open arbitrary content in a `Modal` (default) or `Drawer`. The `render` fn
   * receives its own `dismiss`, so the content can close itself without the
   * caller holding a handle.
   */
  open(render: (dismiss: () => void) => ReactNode, options: SheetOptions = {}): OverlayHandle {
    const id = this.nextId('custom')
    let resolveDismissed!: () => void
    const onDismissed = new Promise<void>((resolve) => {
      resolveDismissed = resolve
    })

    this.push({
      id,
      kind: 'custom',
      options,
      render,
      resolve: () => resolveDismissed(),
    })

    return { dismiss: () => this.settle(id, false), onDismissed }
  }

  /** Convenience over `open` with `surface: 'drawer'`. */
  sheet(
    render: (dismiss: () => void) => ReactNode,
    options: Omit<SheetOptions, 'surface'> = {},
  ): OverlayHandle {
    return this.open(render, { ...options, surface: 'drawer' })
  }

  /**
   * Close everything, settling every pending promise to the NEGATIVE answer
   * (`false`). On logout / route-change a caller awaiting a confirm must not be
   * left hanging, and must certainly not receive `true`.
   */
  dismissAll(): void {
    const open = [...this.entries]
    this.entries = []
    open.forEach((entry) => entry.resolve(false))
    this.emit()
  }
}

/**
 * The singleton. Mount `<OverlayHost />` once at the app root, then call this
 * from anywhere — including outside React.
 */
export const Overlay = new OverlayStore()
