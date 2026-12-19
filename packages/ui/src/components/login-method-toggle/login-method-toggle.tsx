import { cn } from '@servd/core'

export type LoginMethod = 'email' | 'phone'

export interface LoginMethodToggleProps {
  value: LoginMethod
  onChange: (value: LoginMethod) => void
  className?: string
}

/**
 * LoginMethodToggle — the Email / Phone segmented control on the auth screens. Ported from the old
 * frontend `ui/components/login-method-toggle.tsx`; same design + behavior, Tailwind in v4 shorthand.
 * The `h-[44px]`/`p-[4px]`/`gap-[4px]` geometry and the active pill's `shadow-[…]` are kept exact.
 */
export function LoginMethodToggle({
  value,
  onChange,
  className,
}: Readonly<LoginMethodToggleProps>) {
  const methods: LoginMethod[] = ['email', 'phone']
  return (
    <div
      className={cn(
        'flex h-[44px] items-center gap-[4px] rounded-pill bg-page p-[4px]',
        className,
      )}
    >
      {methods.map((method) => (
        <button
          key={method}
          type="button"
          onClick={() => onChange(method)}
          className={cn(
            'h-full flex-1 rounded-pill text-sm leading-5 transition-all',
            value === method
              ? 'bg-panel font-semibold text-text shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
              : 'font-medium text-text-muted hover:text-text',
          )}
        >
          {method === 'email' ? 'Email' : 'Phone number'}
        </button>
      ))}
    </div>
  )
}
