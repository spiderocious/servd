import { qrGeometry } from './qr-geometry'

export type QrFrame = 'none' | 'card' | 'tent' | 'sticker'

export interface QrCardOptions {
  /** The encoded guest URL. */
  value: string
  /** `#RRGGBB`. */
  colour: string
  logo: boolean
  /** Business logo for the centre tile. For PNG export it must be a data: URI (see owner `inlineLogo`). */
  logoUrl?: string | null
  frame: QrFrame
  /** Call-to-action printed above the code. */
  cta: string
  /** Name printed under the code (the table's label). */
  caption: string
  /** The human-readable link printed under the caption. */
  link: string
}

export interface QrCardSvg {
  svg: string
  width: number
  height: number
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Build a standalone, print-ready SVG string of a table's QR card — the frame, the call-to-action, the
 * code (with rounded eyes + optional logo), the table name and the short link. This is what "Download
 * PNG/SVG" and "Print" output, so it mirrors the on-screen `QrStage`. Pure string output (no DOM), sized
 * in a fixed logical coordinate system (it is vector — scale it as large as the print needs).
 */
export function buildQrCardSvg(o: Readonly<QrCardOptions>): QrCardSvg {
  const g = qrGeometry(o.value, o.logo)
  const font = "font-family=\"Geist, system-ui, -apple-system, 'Segoe UI', sans-serif\""
  const qrSize = 240

  const qrMarkup = (ox: number, oy: number) => {
    const s = qrSize / g.dim
    const logo = g.logo && o.logoUrl
      ? `<rect x="${g.logo.x}" y="${g.logo.y}" width="${g.logo.size}" height="${g.logo.size}" rx="${g.logo.size * 0.26}" fill="#fff"/>` +
        `<image href="${esc(o.logoUrl)}" x="${g.logo.x + g.logo.size * 0.1}" y="${g.logo.y + g.logo.size * 0.1}" width="${g.logo.size * 0.8}" height="${g.logo.size * 0.8}" preserveAspectRatio="xMidYMid meet"/>`
      : g.logo
      ? `<rect x="${g.logo.x}" y="${g.logo.y}" width="${g.logo.size}" height="${g.logo.size}" rx="${g.logo.size * 0.26}" fill="${o.colour}"/>` +
        `<text x="${g.logo.x + g.logo.size / 2}" y="${g.logo.y + g.logo.size / 2}" text-anchor="middle" dominant-baseline="central" fill="#fff" font-size="${g.logo.size * 0.62}" font-weight="600" ${font}>S</text>`
      : ''
    return (
      `<g transform="translate(${ox} ${oy}) scale(${s})">` +
      `<path d="${g.data}" fill="${o.colour}" shape-rendering="crispEdges"/>` +
      `<path d="${g.eyeRings}" fill="${o.colour}" fill-rule="evenodd"/><path d="${g.eyeCentres}" fill="${o.colour}"/>${logo}</g>`
    )
  }

  // Bare code: just the QR on white with a quiet zone.
  if (o.frame === 'none') {
    const pad = 28
    const size = qrSize + pad * 2
    return {
      width: size,
      height: size,
      svg:
        `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
        `<rect width="${size}" height="${size}" fill="#fff"/>${qrMarkup(pad, pad)}</svg>`,
    }
  }

  const padX = 36
  const width = qrSize + padX * 2
  const top = 40
  const ctaY = top + 16
  const qrY = ctaY + 22
  const captionY = qrY + qrSize + 40
  const linkY = captionY + 26
  const height = linkY + 40

  let frame = ''
  if (o.frame === 'card') {
    frame = `<rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="24" fill="#fff" stroke="#E1E0DC" stroke-width="2"/>`
  } else if (o.frame === 'tent') {
    // A table tent: the card plus a solid brand "fold" band along the bottom edge, clipped to the card's
    // rounded corners.
    frame =
      `<defs><clipPath id="tent"><rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="24"/></clipPath></defs>` +
      `<rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="24" fill="#fff" stroke="#E1E0DC" stroke-width="2"/>` +
      `<g clip-path="url(#tent)"><rect x="2" y="${height - 26}" width="${width - 4}" height="24" fill="${o.colour}"/></g>`
  } else {
    frame = `<rect x="3" y="3" width="${width - 6}" height="${height - 6}" rx="40" fill="#fff" stroke="${o.colour}" stroke-width="6"/>`
  }
  const ctaText = `<text x="${width / 2}" y="${ctaY}" text-anchor="middle" fill="${o.colour}" font-size="20" ${font}>${esc(o.cta)}</text>`
  const caption = `<text x="${width / 2}" y="${captionY}" text-anchor="middle" fill="#1F1D1A" font-size="24" font-weight="500" ${font}>${esc(o.caption)}</text>`
  const link = `<text x="${width / 2}" y="${linkY}" text-anchor="middle" fill="#86847F" font-size="16" ${font}>${esc(o.link)}</text>`

  return {
    width,
    height,
    svg:
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect width="${width}" height="${height}" fill="#fff"/>${frame}${ctaText}${qrMarkup(padX, qrY)}${caption}${link}</svg>`,
  }
}
