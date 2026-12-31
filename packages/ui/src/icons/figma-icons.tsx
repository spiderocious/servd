import type { SVGProps } from 'react'

/**
 * Icons that come straight from the storefront Figma (paths copied verbatim from the exported assets)
 * because the icon library has no equivalent: the concierge bell on "Call waiter" (icon/bell) and the
 * sun-moon appearance glyph (icon/sun-moon). They take the same `size` prop as the library icons and
 * draw in `currentColor`, so they follow text colour in light and dark.
 */
type FigmaIconProps = Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> & { size?: number | string }

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function ServiceBell({ size = 16, ...rest }: Readonly<FigmaIconProps>) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...rest}>
      <path
        d="M2 13.3333C1.82319 13.3333 1.65362 13.2631 1.5286 13.1381C1.40357 13.013 1.33333 12.8435 1.33333 12.6667V12C1.33333 11.6464 1.47381 11.3072 1.72386 11.0572C1.97391 10.8071 2.31304 10.6667 2.66667 10.6667H13.3333C13.687 10.6667 14.0261 10.8071 14.2761 11.0572C14.5262 11.3072 14.6667 11.6464 14.6667 12V12.6667C14.6667 12.8435 14.5964 13.013 14.4714 13.1381C14.3464 13.2631 14.1768 13.3333 14 13.3333H2Z"
        {...stroke}
      />
      <path
        d="M13.3333 10.6667C13.3333 9.25218 12.7714 7.89562 11.7712 6.89543C10.771 5.89524 9.41449 5.33333 8 5.33333C6.58551 5.33333 5.22896 5.89524 4.22876 6.89543C3.22857 7.89562 2.66667 9.25218 2.66667 10.6667"
        {...stroke}
      />
      <path d="M8 2.66667V5.33333" {...stroke} />
      <path d="M6.66667 2.66667H9.33333" {...stroke} />
    </svg>
  )
}

export function SunMoon({ size = 18, ...rest }: Readonly<FigmaIconProps>) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" {...rest}>
      <path
        d="M9 6C8.62381 6.40215 8.41865 6.93476 8.42783 7.48535C8.43701 8.03595 8.65981 8.56142 9.0492 8.9508C9.43858 9.34019 9.96405 9.56299 10.5146 9.57217C11.0652 9.58135 11.5979 9.37619 12 9C12 9.59334 11.8241 10.1734 11.4944 10.6667C11.1648 11.1601 10.6962 11.5446 10.1481 11.7716C9.59987 11.9987 8.99667 12.0581 8.41473 11.9424C7.83279 11.8266 7.29824 11.5409 6.87868 11.1213C6.45912 10.7018 6.1734 10.1672 6.05764 9.58527C5.94189 9.00333 6.0013 8.40013 6.22836 7.85195C6.45542 7.30377 6.83994 6.83524 7.33329 6.50559C7.82664 6.17595 8.40666 6 9 6Z"
        {...stroke}
      />
      <path
        d="M9 1.5V3M9 15V16.5M3.675 3.675L4.725 4.725M13.275 13.275L14.325 14.325M1.5 9H3M15 9H16.5M4.725 13.275L3.675 14.325M14.325 3.675L13.275 4.725"
        {...stroke}
      />
    </svg>
  )
}

/** The storefront "store" glyph (Figma Store-1--Streamline-Sharp) used by the welcome card's location row. */
export function Storefront({ size = 16, ...rest }: Readonly<FigmaIconProps>) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } as const
  return (
    <svg width={size} height={size} viewBox="-1.75 -0.5 16 16" aria-hidden="true" {...rest}>
      <path d="M8.08333 5.02778C8.08333 6.0403 8.90412 6.86111 9.91667 6.86111C10.9292 6.86111 11.75 6.0403 11.75 5.02778V3.19444L10.5278 0.75H1.97222L0.75 3.19444V5.02778C0.75 6.0403 1.57081 6.86111 2.58333 6.86111C3.59585 6.86111 4.41667 6.0403 4.41667 5.02778" {...s} />
      <path d="M8.08366 5.02783C8.08366 6.04035 7.26288 6.86117 6.25033 6.86117C5.23778 6.86117 4.41699 6.04035 4.41699 5.02783" {...s} />
      <path d="M1.36111 8.08333V14.1944H11.1389V8.08333" {...s} />
      <path d="M6.86111 14.1944V8.08333" {...s} />
      <path d="M1.36111 11.75H6.86111" {...s} />
    </svg>
  )
}

/** A dining table seen from the side — a top and two legs. Not in the icon library (its "table" icons are
 * spreadsheet grids). Used by the owner Orders table tile. Draws in `currentColor`. */
export function DiningTable({ size = 16, ...rest }: Readonly<FigmaIconProps>) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...rest}>
      <path d="M1.5 5.5H14.5" {...stroke} />
      <path d="M3.5 5.5V13" {...stroke} />
      <path d="M12.5 5.5V13" {...stroke} />
      <path d="M6 5.5V9.5" {...stroke} />
      <path d="M10 5.5V9.5" {...stroke} />
    </svg>
  )
}
