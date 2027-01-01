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
  /**
   * Visual variant. `default` — the forms-layer look (`page` track, soft-square segments).
   * `pill` — the Servd "view switch" look (`kbd-bg` track, fully-rounded segments), as in the kitchen
   * top bar (Figma 2108:435).
   */
  variant?: 'default' | 'pill'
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
  variant = 'default',
  fill = false,
  label,
  disabled = false,
  className,
}: Readonly<SegmentedControlProps<T>>) {
  const pill = variant === 'pill'
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        'inline-flex p-[3px]',
        pill ? 'gap-1 rounded-pill bg-kbd-bg p-1' : 'gap-[2px] rounded-[10px] bg-page',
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
              'font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-1',
              pill
                ? 'rounded-pill px-3.5 py-1.5 text-[13px] leading-[18px]'
                : cn(
                    'rounded-[8px]',
                    size === 'sm'
                      ? 'px-[10px] py-[5px] text-[13px] leading-[18px]'
                      : 'px-[14px] py-[7px] text-sm leading-5',
                  ),
              fill && 'flex-1',
              active
                ? cn('bg-panel text-text', pill ? 'font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.06)]' : 'shadow-sm')
                : 'text-text-muted hover:text-text',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
