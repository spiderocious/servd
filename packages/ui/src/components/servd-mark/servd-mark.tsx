import type { SVGProps } from 'react'
import { cn } from '@servd/core'

export interface ServdMarkProps {
  /**
   * `symbol` (default): just the three-part Servd glyph, inheriting `currentColor` for the two arcs
   * (the dot stays brand orange). `tile`: the glyph centred on a rounded navy brand tile, white arcs —
   * the favicon / app-icon lockup.
   */
  variant?: 'symbol' | 'tile'
  /** Square size in px. Default 28 (the shell/app-icon size). */
  size?: number
  /** Extra classes on the outer element. */
  className?: string
  /** Accessible label; omit to mark the mark decorative (aria-hidden). */
  title?: string
}

/** The glyph's intrinsic aspect ratio (19×24). */
const RATIO = 19 / 24

/**
 * The Servd brand symbol — the authoritative three-part glyph (orange dot + two navy arcs) shared with
 * the marketing site (`landing-page/public/brand/servd-symbol.svg`). Use this everywhere the Servd brand
 * appears in-product (wizard chrome, favicons, splash) instead of a letter in a square. A *restaurant's*
 * own logo is a different thing — that stays the restaurant initial on a brand tile.
 */
export function ServdMark({ variant = 'symbol', size = 28, className, title }: ServdMarkProps) {
  if (variant === 'tile') {
    const glyphHeight = Math.round(size * 0.62)
    const glyphWidth = Math.round(glyphHeight * RATIO)
    return (
      <span
        className={cn('inline-flex shrink-0 items-center justify-center', className)}
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.22),
          background: 'var(--color-brand)',
        }}
      >
        <Glyph width={glyphWidth} height={glyphHeight} arcColor="#ffffff" title={title} />
      </span>
    )
  }
  const height = size
  const width = Math.round(size * RATIO)
  return <Glyph width={width} height={height} arcColor="currentColor" title={title} className={className} />
}

function Glyph({
  arcColor,
  title,
  ...props
}: SVGProps<SVGSVGElement> & { arcColor: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 19 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {/* The orange dot never changes colour. */}
      <path
        d="M7.71875 3.78947C8.70251 3.78947 9.5 2.94117 9.5 1.89474C9.5 0.848303 8.70251 0 7.71875 0C6.73499 0 5.9375 0.848303 5.9375 1.89474C5.9375 2.94117 6.73499 3.78947 7.71875 3.78947Z"
        fill="#FF5A1F"
      />
      {/* The two stacked arcs take the mark colour (brand navy on light, white on the tile). */}
      <path
        d="M0 13.2632C0 11.0856 0.813223 8.99721 2.26077 7.45744C3.70832 5.91767 5.67161 5.05263 7.71875 5.05263C9.76589 5.05263 11.7292 5.91767 13.1767 7.45744C14.6243 8.99721 15.4375 11.0856 15.4375 13.2632H0Z"
        fill={arcColor === 'currentColor' ? 'var(--color-brand)' : arcColor}
      />
      <path
        d="M3.5625 15.7895C3.5625 17.967 4.37572 20.0554 5.82327 21.5952C7.27082 23.135 9.23411 24 11.2812 24C13.3284 24 15.2917 23.135 16.7392 21.5952C18.1868 20.0554 19 17.967 19 15.7895H3.5625Z"
        fill={arcColor === 'currentColor' ? 'var(--color-brand)' : arcColor}
      />
    </svg>
  )
}
