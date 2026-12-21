import { useMemo } from 'react'
import { cn } from '@servd/core'
import qrcode from 'qrcode-generator'

export interface QrCodeProps {
  /** The payload to encode — e.g. an `otpauth://` URI or a guest table URL. */
  value: string
  /** Rendered size of the square code, in px (the SVG scales to this). Default 180. */
  size?: number
  /** Error-correction level. `'M'` (default) balances density and resilience; `'Q'`/`'H'` tolerate
   * more damage (useful if a logo overlays the code) at the cost of a denser grid. */
  level?: 'L' | 'M' | 'Q' | 'H'
  /** Quiet-zone width in *modules* around the code (the QR spec asks for 4). Default 4. */
  margin?: number
  /** Accessible label. Defaults to "QR code". The encoded value is never read out (it may be secret). */
  label?: string
  className?: string
}

/**
 * QrCode — renders a real, scannable QR code for `value` as crisp, resolution-independent SVG.
 *
 * It encodes the payload with `qrcode-generator` (pure JS, no network — the value never leaves the
 * device, which matters for secrets like a TOTP `otpauth://` URI) and draws the dark modules as a
 * single `<path>` on a white field. QR codes are read by contrast, so it is intentionally **dark-on-
 * white at all themes** (not token-tinted) — that is what makes it scan; wrap it in a light container.
 *
 * Presentational only: give it a string, it draws the code. No data/network (that belongs in a hook).
 */
export function QrCode({
  value,
  size = 180,
  level = 'M',
  margin = 4,
  label = 'QR code',
  className,
}: Readonly<QrCodeProps>) {
  const { path, dim } = useMemo(() => {
    // typeNumber 0 = auto-pick the smallest version that fits the data.
    const qr = qrcode(0, level)
    qr.addData(value)
    qr.make()
    const count = qr.getModuleCount()
    const total = count + margin * 2
    // One SVG path for every dark module (each a 1×1 rect in module units) — far fewer DOM nodes than
    // a rect-per-module, and it scales cleanly because the viewBox is in module units.
    let d = ''
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.isDark(row, col)) {
          d += `M${col + margin} ${row + margin}h1v1h-1z`
        }
      }
    }
    return { path: d, dim: total }
  }, [value, level, margin])

  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${dim} ${dim}`}
      shapeRendering="crispEdges"
      className={cn('block', className)}
    >
      <rect width={dim} height={dim} fill="#ffffff" />
      <path d={path} fill="#000000" />
    </svg>
  )
}
