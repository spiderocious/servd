import qrcode from 'qrcode-generator'

/** The drawable parts of a styled QR, in module units (viewBox `0 0 dim dim`). */
export interface QrGeometry {
  /** Side length in modules. */
  dim: number
  /** All data modules except the three finder eyes (and the logo cut-out), one path of 1×1 squares. */
  data: string
  /** The three finder "eyes" as rounded rings (fill-rule evenodd). */
  eyeRings: string
  /** The solid rounded centre of each eye. */
  eyeCentres: string
  /** The centre logo tile (module units), or null when no logo. */
  logo: { x: number; y: number; size: number } | null
}

/** Path for a rounded rectangle (module units). */
function rrect(x: number, y: number, w: number, h: number, r: number): string {
  return (
    `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}` +
    `H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
  )
}

/**
 * Compute a QR's geometry: real, scannable modules with **rounded finder eyes** and an optional **centre
 * logo** cut-out. With a logo the error-correction level is raised to `H` (≈30% recoverable) so the
 * covered modules never break scanning. Pure — used by both the React `QrArt` and the print/download SVG.
 */
export function qrGeometry(value: string, withLogo: boolean): QrGeometry {
  const qr = qrcode(0, withLogo ? 'H' : 'M')
  qr.addData(value)
  qr.make()
  const n = qr.getModuleCount()

  // Logo cut-out: an odd number of modules, centred (n is always odd), ~28% of the side.
  let cut = Math.round(n * 0.28)
  if (cut % 2 === 0) cut += 1
  const cutStart = (n - cut) / 2
  const inCut = (r: number, c: number) =>
    withLogo && r >= cutStart && r < cutStart + cut && c >= cutStart && c < cutStart + cut
  const inEye = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7)

  let data = ''
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c) && !inEye(r, c) && !inCut(r, c)) data += `M${c} ${r}h1v1h-1z`
    }
  }

  const origins: [number, number][] = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ]
  let eyeRings = ''
  let eyeCentres = ''
  for (const [ox, oy] of origins) {
    eyeRings += rrect(ox, oy, 7, 7, 2) + rrect(ox + 1, oy + 1, 5, 5, 1.2)
    eyeCentres += rrect(ox + 2, oy + 2, 3, 3, 0.9)
  }

  return {
    dim: n,
    data,
    eyeRings,
    eyeCentres,
    logo: withLogo ? { x: cutStart + 1, y: cutStart + 1, size: cut - 2 } : null,
  }
}
