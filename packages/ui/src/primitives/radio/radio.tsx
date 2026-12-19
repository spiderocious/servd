import { createContext, useContext, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@servd/core'

interface RadioGroupContext {
  name: string
  value: string | undefined
  onChange: (value: string) => void
  disabled?: boolean
}

const RadioCtx = createContext<RadioGroupContext | null>(null)

export interface RadioGroupProps {
  /** Shared input `name`. Auto-generated if omitted. */
  name?: string
  /** Selected value. */
  value: string | undefined
  /** Selection callback. */
  onChange: (value: string) => void
  /** Disable the whole group. */
  disabled?: boolean
  /** Accessible name for the group. */
  label?: string
  children: ReactNode
  className?: string
}

/**
 * RadioGroup — groups `Radio`s so exactly one is selected. Provides the shared `name`, the current
 * value, and the change handler via context; renders a `role="radiogroup"`. Built for the legacy
 * `RadioDot` single-select rows in `settings/shared.tsx` (additive to the forms layer per RFC #6 #12).
 */
export function RadioGroup({ name, value, onChange, disabled, label, children, className }: Readonly<RadioGroupProps>) {
  const autoName = useId()
  return (
    <RadioCtx.Provider value={{ name: name ?? autoName, value, onChange, disabled }}>
      <div role="radiogroup" aria-label={label} className={cn('flex flex-col gap-[10px]', className)}>
        {children}
      </div>
    </RadioCtx.Provider>
  )
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange' | 'name'> {
  /** This option's value. */
  value: string
  /** Label beside the dot; clicking it selects the option. */
  label?: ReactNode
}

/**
 * Radio — a single option; use inside a `RadioGroup`. A visually-hidden native radio drives a custom
 * dot via `peer-*`, matching `Checkbox`. The whole label is clickable.
 */
export function Radio({ value, label, className, disabled, ...rest }: Readonly<RadioProps>) {
  const ctx = useContext(RadioCtx)
  if (!ctx) throw new Error('Radio must be used within a RadioGroup')
  const isDisabled = disabled || ctx.disabled

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5',
        isDisabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <span className="group relative mt-0.5 flex-shrink-0">
        <input
          type="radio"
          name={ctx.name}
          value={value}
          checked={ctx.value === value}
          disabled={isDisabled}
          onChange={() => ctx.onChange(value)}
          className="peer sr-only"
          {...rest}
        />
        <span
          className={cn(
            'flex h-4 w-4 items-center justify-center rounded-full',
            'border border-border-strong bg-panel transition-colors',
            'peer-checked:border-brand',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-border-focus peer-focus-visible:ring-offset-1',
          )}
        >
          <span className="h-2 w-2 rounded-full bg-brand opacity-0 transition-opacity group-has-checked:opacity-100" />
        </span>
      </span>
      {label !== undefined && <span className="text-sm leading-5 text-text">{label}</span>}
    </label>
  )
}
