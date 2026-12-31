// Internal shared scales for the layout primitives (Box, Flex, Stack, Row, Grid, Spacer, Center).
// NOT part of the public surface — the primitives import from here; apps/screens never do.
//
// The whole point of the layout primitives is token-only props: a consumer passes a KEY
// (e.g. gap={4}, radius="card") and the primitive resolves it to the one correct Tailwind v4
// shorthand class. A consumer can never pass a raw class or an arbitrary px/hex value, because
// the prop types below only admit these keys. Tailwind is emitted here (allowed — this is
// @servd/ui), but it is never exposed.

/* ── Spacing: the 4pt grid from tokens.css (--space-1..16). These keys map 1:1 onto Tailwind's
      default spacing scale (gap-4 = 1rem = 16px = --space-4), so no @theme spacing map is needed. */
export type SpaceKey = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16

export const GAP: Record<SpaceKey, string> = {
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
  16: 'gap-16',
}

// Padding, per side + axis. Keyed [prop]→[key]→class so the full class string is a literal
// Tailwind can statically find (no dynamic `p-${k}` concatenation, which Tailwind can't scan).
export const PAD = {
  p: { 1: 'p-1', 2: 'p-2', 3: 'p-3', 4: 'p-4', 5: 'p-5', 6: 'p-6', 8: 'p-8', 10: 'p-10', 12: 'p-12', 16: 'p-16' },
  px: { 1: 'px-1', 2: 'px-2', 3: 'px-3', 4: 'px-4', 5: 'px-5', 6: 'px-6', 8: 'px-8', 10: 'px-10', 12: 'px-12', 16: 'px-16' },
  py: { 1: 'py-1', 2: 'py-2', 3: 'py-3', 4: 'py-4', 5: 'py-5', 6: 'py-6', 8: 'py-8', 10: 'py-10', 12: 'py-12', 16: 'py-16' },
  pt: { 1: 'pt-1', 2: 'pt-2', 3: 'pt-3', 4: 'pt-4', 5: 'pt-5', 6: 'pt-6', 8: 'pt-8', 10: 'pt-10', 12: 'pt-12', 16: 'pt-16' },
  pr: { 1: 'pr-1', 2: 'pr-2', 3: 'pr-3', 4: 'pr-4', 5: 'pr-5', 6: 'pr-6', 8: 'pr-8', 10: 'pr-10', 12: 'pr-12', 16: 'pr-16' },
  pb: { 1: 'pb-1', 2: 'pb-2', 3: 'pb-3', 4: 'pb-4', 5: 'pb-5', 6: 'pb-6', 8: 'pb-8', 10: 'pb-10', 12: 'pb-12', 16: 'pb-16' },
  pl: { 1: 'pl-1', 2: 'pl-2', 3: 'pl-3', 4: 'pl-4', 5: 'pl-5', 6: 'pl-6', 8: 'pl-8', 10: 'pl-10', 12: 'pl-12', 16: 'pl-16' },
} as const satisfies Record<string, Record<SpaceKey, string>>

export const MARGIN = {
  m: { 1: 'm-1', 2: 'm-2', 3: 'm-3', 4: 'm-4', 5: 'm-5', 6: 'm-6', 8: 'm-8', 10: 'm-10', 12: 'm-12', 16: 'm-16' },
  mx: { 1: 'mx-1', 2: 'mx-2', 3: 'mx-3', 4: 'mx-4', 5: 'mx-5', 6: 'mx-6', 8: 'mx-8', 10: 'mx-10', 12: 'mx-12', 16: 'mx-16' },
  my: { 1: 'my-1', 2: 'my-2', 3: 'my-3', 4: 'my-4', 5: 'my-5', 6: 'my-6', 8: 'my-8', 10: 'my-10', 12: 'my-12', 16: 'my-16' },
  mt: { 1: 'mt-1', 2: 'mt-2', 3: 'mt-3', 4: 'mt-4', 5: 'mt-5', 6: 'mt-6', 8: 'mt-8', 10: 'mt-10', 12: 'mt-12', 16: 'mt-16' },
  mr: { 1: 'mr-1', 2: 'mr-2', 3: 'mr-3', 4: 'mr-4', 5: 'mr-5', 6: 'mr-6', 8: 'mr-8', 10: 'mr-10', 12: 'mr-12', 16: 'mr-16' },
  mb: { 1: 'mb-1', 2: 'mb-2', 3: 'mb-3', 4: 'mb-4', 5: 'mb-5', 6: 'mb-6', 8: 'mb-8', 10: 'mb-10', 12: 'mb-12', 16: 'mb-16' },
  ml: { 1: 'ml-1', 2: 'ml-2', 3: 'ml-3', 4: 'ml-4', 5: 'ml-5', 6: 'ml-6', 8: 'ml-8', 10: 'ml-10', 12: 'ml-12', 16: 'ml-16' },
} as const satisfies Record<string, Record<SpaceKey, string>>

/* ── Radius: the four radii in tokens.css, mapped to shorthands in theme.css. */
export type RadiusKey = 'input' | 'card' | 'drawer' | 'pill'
export const RADIUS: Record<RadiusKey, string> = {
  input: 'rounded-input',
  card: 'rounded-card',
  drawer: 'rounded-drawer',
  pill: 'rounded-pill',
}

/* ── Colors: only the theme-mapped token names (theme.css @theme). A consumer picks a token,
      never a hex. Split by usage so `bg`/`border`/`color` admit sensible sets. */
export type BgToken =
  | 'page' | 'panel' | 'brand' | 'brand-hover' | 'brand-muted'
  | 'surface-raised' | 'surface-sunken' | 'surface-note'
  | 'positive-bg' | 'warning-bg' | 'negative-bg' | 'info-bg'
  | 'action-secondary-bg' | 'badge-bg' | 'nav-item-active' | 'toast-bg'
export const BG: Record<BgToken, string> = {
  page: 'bg-page',
  panel: 'bg-panel',
  brand: 'bg-brand',
  'brand-hover': 'bg-brand-hover',
  'brand-muted': 'bg-brand-muted',
  'surface-raised': 'bg-surface-raised',
  'surface-sunken': 'bg-surface-sunken',
  'surface-note': 'bg-surface-note',
  'positive-bg': 'bg-positive-bg',
  'warning-bg': 'bg-warning-bg',
  'negative-bg': 'bg-negative-bg',
  'info-bg': 'bg-info-bg',
  'action-secondary-bg': 'bg-action-secondary-bg',
  'badge-bg': 'bg-badge-bg',
  'nav-item-active': 'bg-nav-item-active',
  'toast-bg': 'bg-toast-bg',
}

export type BorderToken = 'border' | 'border-strong' | 'border-focus' | 'border-cool'
export const BORDER: Record<BorderToken, string> = {
  border: 'border border-border',
  'border-strong': 'border border-border-strong',
  'border-focus': 'border border-border-focus',
  'border-cool': 'border border-border-cool',
}

export type ColorToken =
  | 'text' | 'text-secondary' | 'text-muted' | 'text-disabled'
  | 'text-on-dark' | 'text-danger' | 'text-link' | 'toast-fg'
export const COLOR: Record<ColorToken, string> = {
  text: 'text-text',
  'text-secondary': 'text-text-secondary',
  'text-muted': 'text-text-muted',
  'text-disabled': 'text-text-disabled',
  'text-on-dark': 'text-text-on-dark',
  'text-danger': 'text-text-danger',
  'text-link': 'text-text-link',
  'toast-fg': 'text-toast-fg',
}

/* ── Flex / Grid alignment. */
export type Align = 'start' | 'center' | 'end' | 'stretch' | 'baseline'
export const ALIGN: Record<Align, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
}

export type Justify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
export const JUSTIFY: Record<Justify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
}

/* ── Sizing: token-only width/height. Keeps raw px out while covering real layout needs
      (fill the parent, full viewport, a spacing-grid size, or a named max-width container). */
export type SizeKey = 'full' | 'screen' | 'auto' | 'fit' | SpaceKey
export const WIDTH: Record<SizeKey, string> = {
  full: 'w-full', screen: 'w-screen', auto: 'w-auto', fit: 'w-fit',
  1: 'w-1', 2: 'w-2', 3: 'w-3', 4: 'w-4', 5: 'w-5', 6: 'w-6', 8: 'w-8', 10: 'w-10', 12: 'w-12', 16: 'w-16',
}
export const HEIGHT: Record<SizeKey, string> = {
  full: 'h-full', screen: 'h-screen', auto: 'h-auto', fit: 'h-fit',
  1: 'h-1', 2: 'h-2', 3: 'h-3', 4: 'h-4', 5: 'h-5', 6: 'h-6', 8: 'h-8', 10: 'h-10', 12: 'h-12', 16: 'h-16',
}

export type MaxWKey = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'none'
export const MAX_W: Record<MaxWKey, string> = {
  xs: 'max-w-xs', sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg',
  xl: 'max-w-xl', '2xl': 'max-w-2xl', full: 'max-w-full', none: 'max-w-none',
}

/* ── Grid columns. A count (1..6, 12) or a responsive object {base, md, lg}. Each breakpoint
      resolves to a LITERAL class string (grid-cols-N / md:grid-cols-N / lg:grid-cols-N) so
      Tailwind's scanner can see them — never a dynamic `grid-cols-${n}` it can't find. */
export type ColCount = 1 | 2 | 3 | 4 | 5 | 6 | 12
export type GridCols = ColCount | { base?: ColCount; md?: ColCount; lg?: ColCount }

export const GRID_COLS_BASE: Record<ColCount, string> = {
  1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3',
  4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6', 12: 'grid-cols-12',
}
export const GRID_COLS_MD: Record<ColCount, string> = {
  1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3',
  4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6', 12: 'md:grid-cols-12',
}
export const GRID_COLS_LG: Record<ColCount, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 12: 'lg:grid-cols-12',
}

export type GridFlow = 'row' | 'col' | 'dense'
export const GRID_FLOW: Record<GridFlow, string> = {
  row: 'grid-flow-row',
  col: 'grid-flow-col',
  dense: 'grid-flow-row-dense',
}
