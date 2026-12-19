import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CoinFill({ size = 16, ...props }: Readonly<IconProps>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15.3366 8.00186V9.33519C15.3366 11.5443 12.0533 13.3352 8.00327 13.3352C4.0255 13.3352 0.787429 11.6077 0.673049 9.45313L0.669922 9.33519V8.00186C0.669922 10.211 3.95317 12.0019 8.00327 12.0019C12.0533 12.0019 15.3366 10.211 15.3366 8.00186ZM8.00327 2.66853C12.0533 2.66853 15.3366 4.45939 15.3366 6.66853C15.3366 8.87766 12.0533 10.6685 8.00327 10.6685C3.95317 10.6685 0.669922 8.87766 0.669922 6.66853C0.669922 4.45939 3.95317 2.66853 8.00327 2.66853Z" fill="currentColor"/>
    </svg>
  )
}
