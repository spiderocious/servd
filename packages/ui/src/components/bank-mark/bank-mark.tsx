import type { CSSProperties } from 'react'

export interface BankMarkProps {
  /** Bank display name, e.g. "Access Bank" — initials ("AB") and the colour derive from it. */
  name: string
  /** Square size in px. Default 32 (the payout-accounts table). */
  size?: number
  className?: string
}

/** Known brand colours (matched on the lower-cased name); anything else gets a stable hue from the name. */
const BRAND: ReadonlyArray<readonly [RegExp, string]> = [
  [/gtb|guaranty/, '#E04E0A'],
  [/access/, '#E8672A'],
  [/zenith/, '#C8102E'],
  [/first ?bank/, '#1B3A6B'],
  [/uba|united bank/, '#C8102E'],
  [/stanbic/, '#0033A0'],
  [/fidelity/, '#0073BB'],
  [/wema/, '#6D2077'],
  [/sterling/, '#D71920'],
  [/union/, '#0A5BA8'],
  [/polaris/, '#6F2C91'],
  [/kuda/, '#40196D'],
  [/opay/, '#1DB584'],
  [/palmpay/, '#6B3FE0'],
]

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length >= 2) return ((words[0]?.[0] ?? '') + (words[1]?.[0] ?? '')).toUpperCase()
  return name.trim().slice(0, 2).toUpperCase()
}

function colourFor(name: string): string {
  const lower = name.toLowerCase()
  const hit = BRAND.find(([re]) => re.test(lower))
  if (hit) return hit[1]
  let h = 0
  for (const ch of lower) h = (h * 31 + ch.charCodeAt(0)) % 360
  return `hsl(${h} 55% 38%)`
}

/**
 * BankMark — a small rounded square with a bank's two-letter initials on its brand colour (Figma
 * Settings › Payouts, 32px, radius 8). No bank logo assets are shipped; this is the neutral stand-in.
 */
export function BankMark({ name, size = 32, className }: Readonly<BankMarkProps>) {
  const style: CSSProperties = {
    width: size,
    height: size,
    background: colourFor(name),
    borderRadius: Math.round(size / 4),
    fontSize: Math.max(10, Math.round(size * 0.34)),
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-semibold leading-none text-white${className ? ` ${className}` : ''}`}
      style={style}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  )
}
