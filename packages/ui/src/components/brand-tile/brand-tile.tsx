import { cn } from '@servd/core'

export type BrandTileSize = 'sm' | 'md' | 'lg'

export interface BrandTileProps {
  /** The name whose first character fills the tile (e.g. the business name). */
  name?: string
  /** Size scale. `sm` 28 / `md` 40 / `lg` 48. Default `md`. */
  size?: BrandTileSize
  className?: string
}

/** First character of the name, uppercased; falls back to "S" (Servd). */
function initialOf(name: string | undefined): string {
  return (name?.trim()[0] ?? 'S').toUpperCase()
}

const sizePx: Record<BrandTileSize, number> = { sm: 28, md: 40, lg: 48 }
const radiusPx: Record<BrandTileSize, number> = { sm: 8, md: 8, lg: 10 }
const textClass: Record<BrandTileSize, string> = {
  sm: 'text-[14px] leading-[20px]',
  md: 'text-[14px] leading-[20px]',
  lg: 'text-[16px] leading-[22px]',
}

/**
 * BrandTile — the brand-filled rounded **square** that marks a business/branch: the brand color with the
 * business initial in white (Figma `Logo`, e.g. the mobile top bar 2042:7076 and the More card
 * 2064:8794). Distinct from `Avatar`, which is a circular, two-initial user mark on a muted tint; a
 * business is a square, single-initial, brand-filled tile. Shared because the mobile top bar, the More
 * screen and the sidebar switcher all render it.
 */
export function BrandTile({ name, size = 'md', className }: Readonly<BrandTileProps>) {
  const px = sizePx[size]
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center bg-brand font-semibold text-text-on-dark',
        textClass[size],
        className,
      )}
      style={{ width: px, height: px, borderRadius: radiusPx[size] }}
      aria-hidden="true"
    >
      {initialOf(name)}
    </span>
  )
}
