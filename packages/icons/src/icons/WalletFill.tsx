import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WalletFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33643 5.99985H14.0031C14.3713 5.99985 14.6698 6.29832 14.6698 6.66651V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V5.99985ZM2.00309 1.99985H12.0031V4.66651H1.33643V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985ZM10.0031 9.33319V10.6665H12.0031V9.33319H10.0031Z" fill="currentColor"/>
    </svg>
  )
}
