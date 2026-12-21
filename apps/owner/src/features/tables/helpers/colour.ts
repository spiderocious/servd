/** Relative luminance (WCAG) of a `#RRGGBB` colour, 0 (black) … 1 (white). */
export function relativeLuminance(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m || !m[1]) return 1
  const n = parseInt(m[1], 16)
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255)
}

/** A QR scans by contrast against its (white) background. Colours lighter than this are rejected so an owner
 * can't pick a code that readers can't see. */
const MAX_SCANNABLE_LUMINANCE = 0.4

export function isScannableColour(hex: string): boolean {
  return relativeLuminance(hex) <= MAX_SCANNABLE_LUMINANCE
}
