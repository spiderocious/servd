import type { QrFrameOption, QrStyle } from '../types/tables'

/** What a table's QR looks like until the owner styles it (mirrors backend `DefaultQRStyle`). */
export const DEFAULT_QR_STYLE: QrStyle = {
  colour: '#1E3A8A',
  logo: true,
  frame: 'card',
  label: '',
  cta: 'Scan to order & pay',
}

/** The selectable QR colours (all dark enough to scan on white). The first is the brand blue. */
export const QR_SWATCHES = ['#1E3A8A', '#111111', '#157F3D', '#B8230F', '#B4540A'] as const

export const FRAME_OPTIONS: { value: QrFrameOption; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'card', label: 'Card' },
  { value: 'tent', label: 'Table tent' },
  { value: 'sticker', label: 'Sticker' },
]

/** The preset calls-to-action printed above the code. */
export const CTA_OPTIONS = ['Scan to order & pay', 'Scan to order', 'Scan for the menu', 'Scan to pay'] as const

/** The print note under the frame picker: the physical format and guidance for each frame. */
export const FRAME_PRINT: Record<QrFrameOption, { title: string; note: string }> = {
  none: { title: 'Code only · any size', note: 'Just the code, ready to place on your own artwork. Leave a clear border around it.' },
  card: { title: 'Card · 10 × 15 cm', note: 'Prints sharp at any size. Scans from up to 1.5 m away in low light.' },
  tent: { title: 'Table tent · 21 × 10 cm', note: 'Fold along the base band so the code faces the seat. Scans from up to 1.5 m away.' },
  sticker: { title: 'Sticker · 8 × 8 cm', note: 'Round-cornered and weatherproof on gloss stock. Keep it flat so the code stays readable.' },
}

/** Merge a stored/partial style over the defaults (the backend already does, but a mock or an older
 * cached value may be partial). */
export function withStyleDefaults(style: Partial<QrStyle> | undefined): QrStyle {
  return { ...DEFAULT_QR_STYLE, ...(style ?? {}), cta: style?.cta?.trim() ? style.cta : DEFAULT_QR_STYLE.cta }
}
