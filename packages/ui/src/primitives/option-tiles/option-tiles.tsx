import { cn } from '@servd/core'

export interface OptionTile<T extends string> {
  value: T
  label: string
}

export interface OptionTilesProps<T extends string> {
  options: OptionTile<T>[]
  value: T
  onChange: (value: T) => void
  /** Accessible name for the group, e.g. "Frame". */
  label: string
  disabled?: boolean
  className?: string
}

/**
 * OptionTiles — a row of equal-width, separately bordered choice tiles (single select, `role="radiogroup"`).
 * The selected tile takes the brand tint + brand border. Differs from `SegmentedControl` (one joined
 * track) by keeping each choice a distinct card — Figma "Frame options" (2164:14972).
 */
export function OptionTiles<T extends string>({
  options,
  value,
  onChange,
  label,
  disabled = false,
  className,
}: Readonly<OptionTilesProps<T>>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex w-full items-start gap-2', className)}>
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
              'min-w-0 flex-1 truncate rounded-input px-1 py-[9px] text-center text-[13px] leading-[18px] tracking-[-0.2%] transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus disabled:cursor-not-allowed disabled:opacity-50',
              active
                ? 'border-[1.5px] border-brand bg-badge-bg text-brand'
                : 'border border-border bg-panel text-text hover:bg-action-secondary-hover',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
