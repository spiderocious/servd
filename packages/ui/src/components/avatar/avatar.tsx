import { useState } from 'react'
import { cn } from '@servd/core'

export type AvatarSize = 'sm' | 'md' | 'lg'
export type AvatarTone = 'brand' | 'green' | 'pink' | 'neutral'

export interface AvatarProps {
  /** Full name — used to derive initials and as the image `alt`. */
  name?: string
  /** Photo URL. Falls back to initials if absent or if it fails to load. */
  src?: string
  /** Size scale. `sm` 32 / `md` 40 / `lg` 64. Default `md`. */
  size?: AvatarSize
  /** Background/foreground tone for the initials fallback. Default `brand`. */
  tone?: AvatarTone
  className?: string
}

/** First + last initial, uppercased. */
export function initialsOf(name: string | undefined): string | undefined {
  if (!name) return undefined
  const parts = name.trim().split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || undefined
}

const sizePx: Record<AvatarSize, number> = { sm: 32, md: 40, lg: 64 }
const sizeText: Record<AvatarSize, string> = {
  sm: 'text-[12px] leading-[17px]',
  md: 'text-[14px] leading-[18px]',
  lg: 'text-[23px] leading-[32px]',
}
const toneClass: Record<AvatarTone, string> = {
  brand: 'bg-brand-muted text-brand',
  green: 'bg-paid-bg text-paid-fg',
  pink: 'bg-w-pink-bg text-w-pink-fg',
  neutral: 'bg-kbd-bg text-text-muted',
}

/**
 * Avatar — a circular user/account mark: a photo when `src` loads, otherwise initials derived from
 * `name` on a toned background. Generalized from the waiter `WaiterAvatar`
 * (`waiter-shell.tsx:176` — 32/40/64 sizes, initials, green/pink tone) so the owner account menu and
 * the waiter header share one component. If `src` fails to load, it falls back to initials.
 */
export function Avatar({ name, src, size = 'md', tone = 'brand', className }: Readonly<AvatarProps>) {
  const [failed, setFailed] = useState(false)
  const px = sizePx[size]
  const initials = initialsOf(name)
  const showImage = src && !failed

  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold',
        !showImage && toneClass[tone],
        !showImage && sizeText[size],
        className,
      )}
      style={{ width: px, height: px }}
      aria-label={!showImage && !initials ? (name ?? 'User') : undefined}
    >
      {showImage ? (
        <img src={src} alt={name ?? ''} className="h-full w-full object-cover" onError={() => setFailed(true)} />
      ) : (
        (initials ?? <FallbackGlyph />)
      )}
    </span>
  )
}

/** When there's no name and no photo: a neutral person glyph. */
function FallbackGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[60%] w-[60%]">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5Z" />
    </svg>
  )
}
