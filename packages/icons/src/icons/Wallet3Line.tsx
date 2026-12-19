import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Wallet3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6698 4.66651H15.3364V11.3332H14.6698V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985H14.0031C14.3713 1.99985 14.6698 2.29832 14.6698 2.66651V4.66651ZM13.3364 11.3332H9.33644C7.49551 11.3332 6.00309 9.84079 6.00309 7.99985C6.00309 6.15889 7.49551 4.66651 9.33644 4.66651H13.3364V3.33318H2.66976V12.6665H13.3364V11.3332ZM14.0031 9.99985V5.99985H9.33644C8.23184 5.99985 7.33644 6.89525 7.33644 7.99985C7.33644 9.10439 8.23184 9.99985 9.33644 9.99985H14.0031ZM9.33644 7.33319H11.3364V8.66652H9.33644V7.33319Z" fill="currentColor"/>
    </svg>
  )
}
