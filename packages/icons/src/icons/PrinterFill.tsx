import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PrinterFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66683 11.3333H11.3335V14.6666H4.66683V11.3333ZM12.6668 13.3333V9.99992H3.3335V13.3333H2.00016C1.63198 13.3333 1.3335 13.0348 1.3335 12.6666V5.99992C1.3335 5.63173 1.63198 5.33325 2.00016 5.33325H14.0002C14.3684 5.33325 14.6668 5.63173 14.6668 5.99992V12.6666C14.6668 13.0348 14.3684 13.3333 14.0002 13.3333H12.6668ZM3.3335 6.66658V7.99992H5.3335V6.66658H3.3335ZM4.66683 1.33325H11.3335C11.7017 1.33325 12.0002 1.63173 12.0002 1.99992V3.99992H4.00016V1.99992C4.00016 1.63173 4.29864 1.33325 4.66683 1.33325Z" fill="currentColor"/>
    </svg>
  )
}
