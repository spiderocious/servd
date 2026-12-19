import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Wallet2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3364 4.66651V3.33318H2.66976V12.6665H13.3364V11.3332H8.00311C7.63491 11.3332 7.33644 11.0347 7.33644 10.6665V5.33318C7.33644 4.96499 7.63491 4.66651 8.00311 4.66651H13.3364ZM2.00309 1.99985H14.0031C14.3713 1.99985 14.6698 2.29832 14.6698 2.66651V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985ZM8.66977 5.99985V9.99985H13.3364V5.99985H8.66977ZM10.0031 7.33319H12.0031V8.66652H10.0031V7.33319Z" fill="currentColor"/>
    </svg>
  )
}
