import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerRightDownLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33344 3.33359L3.33352 3.3335L3.3335 4.66683L8.00011 4.6669L8.00018 11.4481L5.36701 8.81498L4.4242 9.75778L8.66684 14.0005L12.9095 9.75778L11.9666 8.81498L9.33351 11.4482L9.33344 3.33359Z" fill="currentColor"/>
    </svg>
  )
}
