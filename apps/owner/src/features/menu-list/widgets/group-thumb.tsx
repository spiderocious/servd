import { Center } from '@servd/ui'

/** Soft pastel backgrounds keyed by the saved group colour, with a sensible default. Mirrors the old
 * `GroupThumb` palette (`owner-menu-screen.tsx:61`). */
const PASTEL: Record<string, string> = {
  '#F59E0B': '#fcebcf',
  '#E8A13A': '#fcebcf',
  '#6366F1': '#ece6fb',
  '#10B981': '#ddf3e4',
  '#F43F5E': '#fbe1ec',
  '#3B82F6': '#dbeafe',
  '#3A6EA5': '#dbeafe',
  '#8B5CF6': '#ece6fb',
  '#EC4899': '#fbe1ec',
  '#14B8A6': '#ccfbf1',
}

/**
 * A 40px rounded tile tinted by a menu group's saved colour, with a menu-board glyph. App-local (the
 * per-group colour is an arbitrary saved hex, not a design token, so it's set via inline `style` —
 * allowed; the screen-lint only bans Tailwind classNames). Ported from `GroupThumb`
 * (`owner-menu-screen.tsx:61`).
 */
export function GroupThumb({ color }: { color: string | null }) {
  const stroke = color ?? '#6B8FF2'
  const bg = (color && PASTEL[color]) ?? '#f0f0f0'
  return (
    <Center style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: bg, flexShrink: 0 }}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 00-5 5v6h3.5" />
        <path d="M19.5 13V22" />
      </svg>
    </Center>
  )
}
