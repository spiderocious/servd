import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Css3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.86683 9.33333H3.22657L2.8633 11.1497L6.69303 12.5858L11.5112 10.9798L12.2404 7.33333H2.26683L2.5335 6H12.5071L13.0404 3.33333H3.06683L3.3335 2H14.6668L12.6668 12L6.66683 14L1.3335 12L1.86683 9.33333Z" fill="currentColor"/>
    </svg>
  )
}
