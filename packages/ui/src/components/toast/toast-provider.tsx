import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { Toast } from './toast'
import type { ToastType } from './toast'

interface ToastEntry {
  id: string
  message: string
  variant: ToastType
}

export interface ToastContextValue {
  /** Queue a toast. Auto-dismisses after `duration` ms (default 3500). */
  toast: (message: string, variant?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} })

export interface ToastProviderProps {
  children: ReactNode
  /** Auto-dismiss delay in ms. Default 3500. */
  duration?: number
}

/**
 * ToastProvider — owns the live toast queue and renders the fixed bottom-right stack. Wrap an app once
 * (near the root), then call `useToast().toast(message, variant)` anywhere below. Ported from the old
 * frontend `@shared/context/toast-context`; same behavior, Tailwind v4 shorthand, lifted into `@servd/ui`
 * so every app shares one implementation.
 */
export function ToastProvider({ children, duration = 3500 }: Readonly<ToastProviderProps>) {
  const [toasts, setToasts] = useState<ToastEntry[]>([])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (message: string, variant: ToastType = 'info') => {
      const id = crypto.randomUUID()
      setToasts((prev) => [...prev, { id, message, variant }])
      setTimeout(() => dismiss(id), duration)
    },
    [dismiss, duration],
  )

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-[24px] right-[24px] z-[9999] flex flex-col items-end gap-[8px]">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            type={t.variant}
            message={t.message}
            onDismiss={() => dismiss(t.id)}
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
