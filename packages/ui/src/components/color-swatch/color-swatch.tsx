import { cn } from '@servd/core'
import { Check } from '@icons'

export interface ColorSwatchProps {
  /** The selectable colors — CSS color strings (hex/rgb/var). */
  colors: string[]
  /** The selected color. */
  value: string
  /** Selection callback. */
  onChange: (color: string) => void
  /** Swatch size. Default `md`. */
  size?: 'sm' | 'md'
  /** Accessible name for the group. */
  label?: string
  className?: string
}

/**
 * ColorSwatch — a row of selectable color swatches. Built from the QR brand-color picker in
 * `view-qr-drawer.tsx` (`SWATCHES`). The colors are arbitrary CSS values supplied by the consumer
 * (brand palette), not design tokens — so the swatch fills use inline `style`, which is the one
 * sanctioned place for a non-token color (it's data, not styling). `role="radiogroup"`.
 */
export function ColorSwatch({ colors, value, onChange, size = 'md', label, className }: Readonly<ColorSwatchProps>) {
  const px = size === 'sm' ? 'size-[24px]' : 'size-[32px]'
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex flex-wrap items-center gap-[10px]', className)}>
      {colors.map((color) => {
        const active = color === value
        return (
          <button
            key={color}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={color}
            onClick={() => onChange(color)}
            className={cn(
              'flex items-center justify-center rounded-full transition-transform',
              px,
              active ? 'ring-2 ring-border-focus ring-offset-2' : 'hover:scale-105',
            )}
            style={{ backgroundColor: color }}
          >
            {active && <Check size={size === 'sm' ? 12 : 16} className="text-white" aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}
