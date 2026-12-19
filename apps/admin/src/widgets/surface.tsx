import type { CSSProperties, ReactNode } from 'react'

/**
 * A bordered panel surface used across admin screens (profile cards, action cards, config rows). The
 * admin console has no generic "card" in @servd/ui yet; rather than bloat shared props or repeat
 * Tailwind in feature files (banned there), this composes a plain box with the design tokens via
 * inline CSS variables — zero Tailwind, usable from any feature. Lives in the app's `widgets/` layer
 * (not `features/`), so it is shared app-wide.
 */
export function Surface({
  children,
  padding = 20,
  style,
}: {
  children: ReactNode
  padding?: number
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        background: 'var(--color-panel)',
        border: '1px solid var(--color-border)',
        borderRadius: 14,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** A soft square icon tile (brand glyph on the badge-bg wash) — recurs on money cards, empty states. */
export function IconTile({
  children,
  size = 40,
  tone = 'brand',
}: {
  children: ReactNode
  size?: number
  tone?: 'brand' | 'muted'
}) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: 10,
        background: tone === 'brand' ? 'var(--color-badge-bg)' : 'var(--color-page)',
        color: tone === 'brand' ? 'var(--color-brand)' : 'var(--color-text-muted)',
      }}
    >
      {children}
    </span>
  )
}
