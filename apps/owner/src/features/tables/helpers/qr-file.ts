import { buildQrCardSvg } from '@servd/ui'
import type { QrCardOptions } from '@servd/ui'
import { makeZip, type ZipEntry } from './qr-zip'

export type QrFormat = 'png' | 'svg'

function save(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function fileSafe(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'table'
}

/** Rasterise the QR card to a PNG at `scale`× its logical size (vector → crisp at any print size). */
function toPng(svg: string, width: number, height: number, scale: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }))
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        URL.revokeObjectURL(url)
        reject(new Error('Canvas is not available'))
        return
      }
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create the PNG'))), 'image/png')
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not render the QR code'))
    }
    img.src = url
  })
}

/** Fetch the logo and inline it as a data: URI so the exported SVG/PNG is self-contained (a PNG render
 * can't load external images, and a downloaded SVG shouldn't depend on the CDN). Returns null when the
 * image can't be read (e.g. no CORS) — the card then falls back to the Servd "S" mark. */
async function inlineLogo(url: string | null | undefined): Promise<string | null> {
  if (!url || url.startsWith('data:')) return url ?? null
  try {
    const res = await fetch(url, { mode: 'cors' })
    if (!res.ok) return null
    const blob = await res.blob()
    return await new Promise<string | null>((resolve) => {
      const r = new FileReader()
      r.onload = () => resolve(typeof r.result === 'string' ? r.result : null)
      r.onerror = () => resolve(null)
      r.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

/** Download a table's QR card as PNG (4× resolution) or SVG. */
export async function downloadQr(input: QrCardOptions, format: QrFormat): Promise<void> {
  const options = { ...input, logoUrl: await inlineLogo(input.logoUrl) }
  const { svg, width, height } = buildQrCardSvg(options)
  const base = `qr-${fileSafe(options.caption)}`
  if (format === 'svg') {
    save(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${base}.svg`)
    return
  }
  save(await toPng(svg, width, height, 4), `${base}.png`)
}

/** Download many tables' QR cards as one ZIP of PNGs (named `qr-<table>.png`, de-duplicated). */
export async function downloadQrZip(cards: ReadonlyArray<QrCardOptions>, zipName = 'qr-codes'): Promise<void> {
  const logo = await inlineLogo(cards[0]?.logoUrl)
  const used = new Map<string, number>()
  const entries: ZipEntry[] = []
  for (const card of cards) {
    const { svg, width, height } = buildQrCardSvg({ ...card, logoUrl: logo })
    const png = await toPng(svg, width, height, 4)
    const base = `qr-${fileSafe(card.caption)}`
    const n = (used.get(base) ?? 0) + 1
    used.set(base, n)
    entries.push({ name: `${n > 1 ? `${base}-${n}` : base}.png`, data: new Uint8Array(await png.arrayBuffer()) })
  }
  save(makeZip(entries), `${zipName}.zip`)
}

/** Print a table's QR card: opens a minimal print window containing just the vector artwork. Returns
 * false if the browser blocked the window (the caller should say so). */
export function printQr(options: QrCardOptions): boolean {
  // Print renders the live <img> in a new window, so the remote logo URL is fine here.
  const { svg } = buildQrCardSvg(options)
  const win = window.open('', '_blank', 'width=640,height=840')
  if (!win) return false
  win.document.open()
  win.document.write(
    `<!doctype html><html><head><title>${options.caption.replace(/</g, '&lt;')}</title>` +
      '<style>@page{margin:12mm}html,body{margin:0;background:#fff}body{display:flex;justify-content:center;padding:8mm}svg{width:100%;max-width:120mm;height:auto}</style>' +
      `</head><body>${svg}</body></html>`,
  )
  win.document.close()
  win.focus()
  // A document.write'd page has no reliable `load` to wait on; give the SVG a beat to lay out, then print.
  window.setTimeout(() => win.print(), 300)
  return true
}
