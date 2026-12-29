import { useMemo } from 'react'
import { cn } from '@servd/core'
import { qrGeometry } from './qr-geometry'

export interface QrArtProps {
  /** The payload to encode — a table's guest URL. */
  value: string
  /** Rendered size of the square code in px. Default 156. */
  size?: number
  /** Colour of the modules, eyes and logo tile (`#RRGGBB`). Default brand blue. */
  color?: string
  /** Puts a rounded logo tile in the centre (and raises error correction to compensate). */
  logo?: boolean
  /** The glyph inside the logo tile. Default "S". */
  logoText?: string
  /** The business's own logo image for the centre tile. Falls back to the `logoText` glyph when absent. */
  logoUrl?: string | null
  /** Accessible label. The encoded value is never read out. */
  label?: string
  className?: string
}

/**
 * QrArt — a real, scannable QR code drawn as SVG with the Servd look: rounded finder eyes, a custom
 * colour and an optional centre logo tile. Where `QrCode` is the plain dark-on-white utility (2FA
 * secrets, scanners), `QrArt` is the **branded** code printed on tables. Same on-device encoding
 * (`qrcode-generator`), so the value never leaves the browser. Transparent background — place it on a
 * light surface so it scans.
 */
export function QrArt({
  value,
  size = 156,
  color = '#1E3A8A',
  logo = false,
  logoText = 'S',
  logoUrl = null,
  label = 'QR code',
  className,
}: Readonly<QrArtProps>) {
  const g = useMemo(() => qrGeometry(value, logo), [value, logo])
  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${g.dim} ${g.dim}`}
      className={cn('block shrink-0', className)}
    >
      <path d={g.data} fill={color} shapeRendering="crispEdges" />
      <path d={g.eyeRings} fill={color} fillRule="evenodd" />
      <path d={g.eyeCentres} fill={color} />
      {g.logo ? (
        <>
          <rect x={g.logo.x} y={g.logo.y} width={g.logo.size} height={g.logo.size} rx={g.logo.size * 0.26} fill={logoUrl ? '#ffffff' : color} />
          {logoUrl ? (
            <image
              href={logoUrl}
              x={g.logo.x + g.logo.size * 0.1}
              y={g.logo.y + g.logo.size * 0.1}
              width={g.logo.size * 0.8}
              height={g.logo.size * 0.8}
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
          <text
            x={g.logo.x + g.logo.size / 2}
            y={g.logo.y + g.logo.size / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize={g.logo.size * 0.62}
            fontWeight={600}
            fontFamily="Geist, system-ui, sans-serif"
          >
            {logoText}
          </text>
          )}
        </>
      ) : null}
    </svg>
  )
}
