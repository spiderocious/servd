// A framework-free, module-level toast STORE. It exists so code that runs OUTSIDE React — notably
// `@servd/api`'s `createQueryClient` QueryCache.onError, which is constructed before any component
// mounts — can surface a toast without reaching into `@servd/ui` (which it must not import) or holding
// a React hook. `@servd/api` calls `emitToast(...)`; `@servd/ui`'s `ToastProvider` renders the queue
// via `useSyncExternalStore(subscribeToasts, getToastsSnapshot)`. The store lives in `@servd/core`
// because it is the one package both `@servd/api` and `@servd/ui` may depend on, and it is pure TS.
//
// WHY A STORE, NOT A PUB/SUB (sprint 010): the earlier design emitted into the provider's local
// `useState` queue via a subscription. At app boot a read-error toast is emitted SYNCHRONOUSLY from
// react-query's onError, inside the very update that transitions the query to `error` and drives the
// screen's ErrorState render. A setState landing in that in-flight, StrictMode-doubled, concurrent
// render produced a TORN COMMIT — the provider's state reached the toast but the committed DOM never
// showed it (observed: the stack's length attribute committed as 1 while its mapped children committed
// as 0). Deferring the emit (microtask, setTimeout, rAF) only RACES the boot render — it can still
// tear on a slow boot. The correct fix is to hold the queue in an external store and read it with
// `useSyncExternalStore`, the React API purpose-built to give a tear-free, consistent read of external
// state across concurrent renders. The emit can then stay synchronous and never tears, at boot or rest.

/** Toast severity, mirrored from `@servd/ui`'s `ToastType` but declared here so the store stays UI-free. */
export type ToastTone = 'success' | 'error' | 'info'

/** One live toast in the queue. `id` is stable for the toast's lifetime; `at` is its creation time. */
export interface ToastEntry {
  id: string
  message: string
  tone: ToastTone
  at: number
}

type ToastsListener = () => void

// Everything is pinned to `globalThis` under Symbol keys, not plain module-level state. Reason: the
// emitter lives in `@servd/api` and the reader in `@servd/ui`, which import `@servd/core` independently.
// In the Nx/Vite dev graph (and some optimizeDeps/HMR states) those two import chains can evaluate this
// module TWICE under different module identities — a src copy and a pre-bundled copy — giving two
// separate stores, so `emitToast` (api's copy) would never reach the reader (ui's copy) and the global
// read-error toast would silently never fire. A `globalThis`-keyed store is the one thing both copies
// share by identity, so it survives duplicate evaluation. Symbol keys so they can't collide.
interface ToastStore {
  queue: ToastEntry[]
  /** A cached snapshot array. useSyncExternalStore requires getSnapshot to return the SAME reference
   * when nothing changed, or it re-renders forever. Rebuilt only when `queue` mutates. */
  snapshot: ToastEntry[]
  listeners: Set<ToastsListener>
  seq: number
}

const STORE_KEY = Symbol.for('@servd/core/toast-store')
type GlobalWithStore = typeof globalThis & { [STORE_KEY]?: ToastStore }
const g = globalThis as GlobalWithStore
const store: ToastStore = (g[STORE_KEY] ??= {
  queue: [],
  snapshot: [],
  listeners: new Set<ToastsListener>(),
  seq: 0,
})

/** Recompute the cached snapshot (new reference) and notify every reader. Called after any mutation. */
function commit(): void {
  store.snapshot = store.queue.slice()
  for (const listener of [...store.listeners]) {
    try {
      listener()
    } catch {
      // A broken reader must never break the store or other readers.
    }
  }
}

/**
 * Emit a toast. Safe to call from anywhere, including OUTSIDE React (react-query's onError) and before
 * any provider has mounted — the entry simply sits in the queue until a reader renders it, so unlike the
 * old pub/sub nothing is dropped for arriving a tick early. Returns the new toast's id. Never throws.
 *
 * Auto-dismiss is owned by the UI (`ToastProvider` schedules `dismissToast` after its `duration` prop),
 * NOT here: `@servd/core` is pure, DOM-free TS and must not call `setTimeout`. The store only holds the
 * queue and notifies readers.
 */
export function emitToast(message: string, tone: ToastTone = 'info'): string {
  const id = `t${(store.seq += 1)}`
  store.queue.push({ id, message, tone, at: Date.now() })
  commit()
  return id
}

/** Remove a toast by id (the UI's auto-dismiss timer, or its dismiss button). No-op for an unknown id. */
export function dismissToast(id: string): void {
  const next = store.queue.filter((t) => t.id !== id)
  if (next.length === store.queue.length) return // nothing removed; don't churn the snapshot
  store.queue = next
  commit()
}

/**
 * Subscribe to queue changes. For `useSyncExternalStore`'s first argument. Returns an unsubscribe fn.
 * A reader that subscribes late still renders the current queue via `getToastsSnapshot`, so there is no
 * "subscribed too late to see the emit" race — the state is the queue, not a transient event.
 */
export function subscribeToasts(listener: ToastsListener): () => void {
  store.listeners.add(listener)
  return () => {
    store.listeners.delete(listener)
  }
}

/**
 * The current queue as a STABLE reference — the same array identity until the queue next mutates. For
 * `useSyncExternalStore`'s second (and, reused, third/server) argument. Reading this during a concurrent
 * render is tear-free: every reader in a given commit sees the same snapshot.
 */
export function getToastsSnapshot(): ToastEntry[] {
  return store.snapshot
}
