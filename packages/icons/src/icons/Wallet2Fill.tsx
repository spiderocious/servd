import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Wallet2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6698 5.33318H8.66977C8.30157 5.33318 8.00311 5.63165 8.00311 5.99985V9.99985C8.00311 10.3681 8.30157 10.6665 8.66977 10.6665H14.6698V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985H14.0031C14.3713 1.99985 14.6698 2.29832 14.6698 2.66651V5.33318ZM10.0031 7.33319H12.0031V8.66652H10.0031V7.33319Z" fill="currentColor"/>
    </svg>
  )
}
