import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RulerFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.28617 8.87591L4.70038 10.2901L5.6432 9.34731L4.22898 7.93311L5.6432 6.5189L7.52883 8.40451L8.47163 7.46171L6.58601 5.57609L8.00023 4.16188L9.41443 5.57609L10.3572 4.63328L8.94303 3.21906L10.8286 1.33345C11.089 1.0731 11.5111 1.0731 11.7714 1.33345L15.0713 4.63328C15.3316 4.89363 15.3316 5.31574 15.0713 5.57609L5.17179 15.4756C4.91144 15.7359 4.48933 15.7359 4.22898 15.4756L0.929152 12.1758C0.668798 11.9154 0.668798 11.4933 0.929152 11.233L3.28617 8.87591Z" fill="currentColor"/>
    </svg>
  )
}
