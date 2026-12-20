import { createContext, useCallback, useContext, useEffect, useRef, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { dismissToast, emitToast, getToastsSnapshot, subscribeToasts } from '@servd/core'
import { Toast } from './toast'
import type { ToastType } from './toast'

export interface ToastContextValue {
  /** Queue a toast. Auto-dismisses after the provider's `duration` ms (default 3500). */
  toast: (message: string, variant?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} })

export interface ToastProviderProps {
  children: ReactNode
  /** Auto-dismiss delay in ms. Default 3500. */
  duration?: number
}

/**
 * ToastProvider — renders the fixed bottom-right toast stack. Wrap an app once (near the root), then
 * call `useToast().toast(message, variant)` anywhere below.
 *
 * The live toast queue does NOT live in this component — it lives in the framework-free store in
 * `@servd/core` (the toast "bus"), and this provider reads it via `useSyncExternalStore`. That is
 * deliberate and load-bearing: code that runs OUTSIDE React — notably `@servd/api`'s
 * `QueryCache.onError` global read-error toast — calls `emitToast(...)` on that same store. When such
 * an emit lands DURING React's boot render (an initial query error mounts an ErrorState while, under
 * StrictMode, the tree is rendering twice), a plain `useState` queue updated from the non-React
 * callback would TEAR: the committed DOM could show the stack container's length yet drop its children
 * (observed: a failed boot query emitted, state reached length 2, but zero toast nodes committed).
 * `useSyncExternalStore` is purpose-built to read external, non-React state without tearing, so the
 * rendered list is always consistent with the store regardless of when the emit fires. There is NO
 * local queue state, no manual subscribe effect, and no ref indirection here — only the store read.
 */
export function ToastProvider({ children, duration = 3500 }: Readonly<ToastProviderProps>) {
  // The rendered list comes straight from the external store — never copied into local state, so it
  // cannot tear. getToastsSnapshot returns a stable (cached) reference, required by useSyncExternalStore.
  const toasts = useSyncExternalStore(subscribeToasts, getToastsSnapshot, getToastsSnapshot)

  // Auto-dismiss is the provider's job: `@servd/core` is DOM-free and must not own timers. Schedule one
  // dismissal per entry, tracked by id so StrictMode's double-invoke (and ordinary re-renders) can't
  // double-schedule or cancel a live timer. The timer is a pure side-effect that calls dismissToast on
  // the store; it never feeds a local render list, so it introduces no tearing.
  const scheduled = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())
  useEffect(() => {
    const timers = scheduled.current
    const live = new Set(toasts.map((t) => t.id))
    // Schedule a dismissal for any entry we haven't already scheduled.
    for (const t of toasts) {
      if (!timers.has(t.id)) {
        timers.set(
          t.id,
          setTimeout(() => dismissToast(t.id), duration),
        )
      }
    }
    // GC map entries for ids the store no longer holds (dismissed by click or by their own timer), so
    // the map can't grow unbounded over a long session. Their timers have already fired or been cleared.
    for (const id of [...timers.keys()]) {
      if (!live.has(id)) {
        clearTimeout(timers.get(id))
        timers.delete(id)
      }
    }
  }, [toasts, duration])

  // Clear every pending timer on unmount so a torn-down provider leaves nothing dangling.
  useEffect(() => {
    const timers = scheduled.current
    return () => {
      for (const handle of timers.values()) clearTimeout(handle)
      timers.clear()
    }
  }, [])

  // Screen-level toasts go through the SAME store as the global read-error toast, so there is exactly
  // one queue and one render path. `toast(message, variant)` is just `emitToast`.
  const toast = useCallback((message: string, variant: ToastType = 'info') => {
    emitToast(message, variant)
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-[24px] right-[24px] z-[9999] flex flex-col items-end gap-[8px]">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            type={t.tone}
            message={t.message}
            onDismiss={() => dismissToast(t.id)}
            className="pointer-events-auto max-w-[360px] animate-[toast-in_200ms_ease-out]"
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

/** Access the toast queue. Must be called under a `ToastProvider`. */
export function useToast(): ToastContextValue {
  return useContext(ToastContext)
}
