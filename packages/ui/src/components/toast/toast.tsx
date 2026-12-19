import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@servd/core'
import { Check, AlertCircle, Info, X } from '@icons'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  type?: ToastType
  message: string
  action?: { label: string; onClick: () => void }
  onDismiss?: () => void
}

// Status glyphs rendered from @icons (pre-sized) — no bundled PNG/SVG assets, and they theme via
// currentColor. Replaces the old frontend's imported `toast*Url` images.
const iconMap: Record<ToastType, ReactNode> = {
  success: <Check size={18} aria-hidden="true" className="block size-[18px] shrink-0" />,
  error: <AlertCircle size={18} aria-hidden="true" className="block size-[18px] shrink-0" />,
  info: <Info size={18} aria-hidden="true" className="block size-[18px] shrink-0" />,
}

/**
 * Toast — the Servd toast surface (Figma ServdToast 2144:1417): a status glyph, a message, an optional
 * inline action, and an optional dismiss button. Themed by the `--color-toast-*` tokens + `shadow-toast`.
 * Ported from the old frontend `ui/components/toast.tsx`; same design + behavior, Tailwind v4 shorthand,
 * imported image icons → `@icons` glyphs (no bundled assets). Pair with `ToastProvider` / `useToast`.
 */
export function Toast({
  type = 'success',
  message,
  action,
  onDismiss,
  className,
  ...rest
}: Readonly<ToastProps>) {
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      className={cn(
        'inline-flex items-center gap-[12px] rounded-[12px] py-[12px] pl-[14px] pr-[12px]',
        'bg-toast-bg text-toast-fg shadow-toast',
        'text-sm leading-5 tracking-[-0.056px]',
        className,
      )}
      {...rest}
    >
      {iconMap[type]}
      <p className="font-normal">{message}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="shrink-0 rounded-[4px] font-medium transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          {action.label}
        </button>
      )}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="grid size-[16px] shrink-0 place-items-center rounded-[4px] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-current"
        >
          <X size={16} aria-hidden="true" className="block size-[16px]" />
        </button>
      )}
    </div>
  )
}
