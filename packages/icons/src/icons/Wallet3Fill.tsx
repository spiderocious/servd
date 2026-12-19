import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Wallet3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6698 3.99985H10.0031C7.79397 3.99985 6.00309 5.79071 6.00309 7.99985C6.00309 10.209 7.79397 11.9999 10.0031 11.9999H14.6698V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985H14.0031C14.3713 1.99985 14.6698 2.29832 14.6698 2.66651V3.99985ZM10.0031 5.33318H15.3364V10.6665H10.0031C8.53031 10.6665 7.33644 9.47259 7.33644 7.99985C7.33644 6.52709 8.53031 5.33318 10.0031 5.33318ZM10.0031 7.33319V8.66652H12.0031V7.33319H10.0031Z" fill="currentColor"/>
    </svg>
  )
}
