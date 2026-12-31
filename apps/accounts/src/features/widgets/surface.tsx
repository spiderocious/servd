import type { CSSProperties, ReactNode } from 'react'

/**
 * A bordered panel surface for the accounts auth screens (the card the form sits in). @servd/ui has
 * no generic "card" primitive yet; rather than repeat Tailwind in feature files (banned there), this
 * composes a plain box with design tokens via inline CSS variables — zero Tailwind. Mirrors the
 * admin app's `widgets/surface` so the two auth surfaces read identically.
 */
export function Surface({
  children,
  padding = 24,
  style,
}: {
  children: ReactNode
  padding?: number
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        background: 'var(--color-panel-bg)',
        border: '1px solid var(--color-border)',
        borderRadius: 16,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
