import type { Breakpoint, FrameKind, ParsedName, Theme } from './contract.ts'

const SEP = /\s+·\s+/
const BP: Record<string, Breakpoint> = { mobile: 'mobile', tablet: 'tablet', web: 'desktop', desktop: 'desktop' }

/**
 * Parse `Feature · State · Breakpoint` (sprint 018 §1). Desktop frames carry no suffix; `Web` is an alias.
 * A `Dark`/`Light` token anywhere sets the theme (else the ancestor section decides). Width is the
 * fallback breakpoint signal when the name has none.
 */
export function parseFrameName(name: string, width: number, sectionPath: string[]): ParsedName & { ok: boolean } {
  const tokens = name.split(SEP).map((t) => t.trim()).filter(Boolean)
  let theme: Theme = sectionPath.some((s) => /dark/i.test(s) || s.includes('🌙')) ? 'dark' : 'light'
  let breakpoint: Breakpoint | null = null
  const rest: string[] = []
  for (const t of tokens) {
    const lower = t.toLowerCase()
    if (lower === 'dark') { theme = 'dark'; continue }
    if (lower === 'light') { theme = 'light'; continue }
    if (BP[lower] && breakpoint === null) { breakpoint = BP[lower] ?? null; continue }
    rest.push(t)
  }
  const bp: Breakpoint = breakpoint ?? (width <= 480 ? 'mobile' : width <= 1100 ? 'tablet' : 'desktop')
  const [feature = name, ...state] = rest
  return { feature, state, breakpoint: bp, theme, ok: tokens.length > 1 }
}

/** What a top-level frame is. Notes/dropdown fragments/guides are recorded but never mapped as screens. */
export function classifyFrame(name: string, type: string, width: number, height: number): FrameKind {
  if (type === 'COMPONENT' || type === 'COMPONENT_SET') return 'component'
  if (/^(note|label|row)\b/i.test(name) || type === 'TEXT') return 'note'
  if (/^(dropdown|popover|tooltip)\b/i.test(name)) return 'fragment'
  if (/guide\b/i.test(name)) return 'guide'
  if (width < 360 || height < 200) return 'fragment'
  if (type === 'FRAME' || type === 'INSTANCE' || type === 'GROUP') return 'screen'
  return 'other'
}

/** The frame name without breakpoint/theme tokens — what mapping rules match against. */
export function matchName(name: string): string {
  return name
    .split(SEP)
    .map((t) => t.trim())
    .filter((t) => !/^(mobile|tablet|web|desktop|dark|light)$/i.test(t))
    .join(' · ')
}

export function slug(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
