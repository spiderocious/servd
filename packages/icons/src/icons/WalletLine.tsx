import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function WalletLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.0031 4.66651H14.0031C14.3713 4.66651 14.6698 4.96499 14.6698 5.33318V13.3332C14.6698 13.7014 14.3713 13.9999 14.0031 13.9999H2.00309C1.63491 13.9999 1.33643 13.7014 1.33643 13.3332V2.66651C1.33643 2.29832 1.63491 1.99985 2.00309 1.99985H12.0031V4.66651ZM2.66976 5.99985V12.6665H13.3364V5.99985H2.66976ZM2.66976 3.33318V4.66651H10.6698V3.33318H2.66976ZM10.0031 8.66652H12.0031V9.99985H10.0031V8.66652Z" fill="currentColor"/>
    </svg>
  )
}
