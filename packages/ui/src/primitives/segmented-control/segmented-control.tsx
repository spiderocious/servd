import { cn } from '@servd/core'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
}

export interface SegmentedControlProps<T extends string> {
  /** The options, laid out as a pill group. */
  options: SegmentedOption<T>[]
  /** Selected value. */
  value: T
  /** Selection callback. */
  onChange: (value: T) => void
  /** Size. Default `md`. */
  size?: 'sm' | 'md'
  /** Stretch segments to fill the width. Default false. */
  fill?: boolean
  /** Accessible name for the group. */
  label?: string
  disabled?: boolean
  className?: string
}

/**
 * SegmentedControl — a pill-group single-select (the legacy `InlineSelect`, ~13 uses — `settings/shared.tsx`).
 * The segmented sibling of the dropdown `Select`: all options visible at once, one highlighted. Additive
 * to the forms layer (RFC #6 #11). `role="radiogroup"` with `aria-checked` segments.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  fill = false,
  label,
  disabled = false,
  className,
}: Readonly<SegmentedControlProps<T>>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex gap-[2px] rounded-[10px] bg-page p-[3px]',
        fill && 'flex w-full',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(opt.value)}
            className={cn(
              'rounded-[8px] font-medium transition-colors focus-visible:outline-none',
              size === 'sm' ? 'px-[10px] py-[5px] text-[13px] leading-[18px]' : 'px-[14px] py-[7px] text-sm leading-5',
              fill && 'flex-1',
              active ? 'bg-panel text-text shadow-sm' : 'text-text-muted hover:text-text',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
