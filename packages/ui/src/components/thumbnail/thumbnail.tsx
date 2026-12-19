import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@servd/core'

export type ThumbnailSize = 'sm' | 'md' | 'lg'

export interface ThumbnailProps {
  /** Image URL. Falls back to the placeholder if absent or if it fails to load. */
  src?: string | null
  /** Accessible description of the image. Decorative thumbnails can pass `""`. */
  alt?: string
  /** Size scale. `sm` 32 / `md` 40 / `lg` 56. Default `md`. */
  size?: ThumbnailSize
  /** Fallback glyph shown when there's no image (e.g. a bowl for a dish). Defaults to a generic one. */
  placeholder?: ReactNode
  className?: string
}

const sizePx: Record<ThumbnailSize, number> = { sm: 32, md: 40, lg: 56 }

/**
 * Thumbnail — a rounded-square image tile with a muted placeholder fallback, for list rows that show
 * a small picture of a thing (a dish, a category). Ported from the hand-rolled `Thumb`
 * (`owner-menu-group-screen.tsx:149` — 40px `rounded-[8px]`, `bg-[#efefed]` placeholder with a centered
 * bowl glyph, `object-cover` photo). Square + small, where `Avatar` is circular + identity; the two
 * stay separate on purpose.
 */
export function Thumbnail({ src, alt = '', size = 'md', placeholder, className }: Readonly<ThumbnailProps>) {
  const [failed, setFailed] = useState(false)
  const px = sizePx[size]
  const showImage = src && !failed

  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-kbd-bg text-text-muted',
        className,
      )}
      style={{ width: px, height: px }}
    >
      {showImage ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" onError={() => setFailed(true)} />
      ) : (
        (placeholder ?? <FallbackGlyph />)
      )}
    </span>
  )
}

/** Neutral image-placeholder glyph when no `placeholder` is supplied. */
function FallbackGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true" className="h-[55%] w-[55%]">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  )
}
