import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RulerLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.22898 9.81871L2.34337 11.7044L4.70038 14.0614L13.6571 5.10468L11.3 2.74766L9.88583 4.16188L10.8286 5.10468L9.88583 6.0475L8.94303 5.10468L7.52883 6.5189L8.94303 7.93311L8.00023 8.87591L6.58601 7.46171L5.17179 8.87591L6.1146 9.81871L5.17179 10.7615L4.22898 9.81871ZM11.7714 1.33345L15.0713 4.63328C15.3316 4.89363 15.3316 5.31574 15.0713 5.57609L5.17179 15.4756C4.91144 15.7359 4.48933 15.7359 4.22898 15.4756L0.929152 12.1758C0.668798 11.9154 0.668798 11.4933 0.929152 11.233L10.8286 1.33345C11.089 1.0731 11.5111 1.0731 11.7714 1.33345Z" fill="currentColor"/>
    </svg>
  )
}
