import { cn } from '@servd/core'

export interface SwitchProps {
  /** Controlled on/off state. */
  checked: boolean
  /** Called with the next state when toggled. */
  onCheckedChange: (checked: boolean) => void
  id?: string
  /** Optional trailing label; when set, renders label + control as a clickable pair. */
  label?: string
  disabled?: boolean
  'aria-label'?: string
  className?: string
}

/**
 * Switch — a toggle (`role="switch"`). Ported from the old frontend `ui/primitives/switch.tsx`;
 * same design + behavior, Tailwind in v4 shorthand. The click `stopPropagation`s because switches
 * commonly sit inside clickable table rows and must not trigger the row. Provide either a `label`
 * or an `aria-label` for accessibility.
 */
export function Switch({
  checked,
  onCheckedChange,
  id,
  label,
  disabled = false,
  'aria-label': ariaLabel,
  className,
}: Readonly<SwitchProps>) {
  const control = (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ? undefined : ariaLabel}
      disabled={disabled}
      onClick={(e) => {
        // Switches often sit inside clickable table rows.
        e.stopPropagation()
        onCheckedChange(!checked)
      }}
      className={cn(
        'relative block h-[20px] w-[36px] shrink-0 rounded-full transition-colors',
        // WCAG 2.2 target size (24px): the visual stays 20px, the tappable area grows 3px on each side.
        "before:absolute before:-inset-[3px] before:content-['']",
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-brand' : 'bg-border',
        !label && className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-[3px] top-[3px] size-[14px] rounded-full bg-white transition-transform',
          checked && 'translate-x-[16px]',
        )}
      />
    </button>
  )

  if (!label) return control

  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      {control}
      <label
        htmlFor={id}
        className={cn(
          'text-sm leading-5 text-text',
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        )}
      >
        {label}
      </label>
    </div>
  )
}
