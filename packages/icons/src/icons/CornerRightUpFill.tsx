import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerRightUpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33343 12.6668L3.33352 12.6669L3.3335 11.3336L8.0001 11.3335L8.00016 6.27613H4.3907L8.66683 2L12.943 6.27613L9.3335 6.27614L9.33343 12.6668Z" fill="currentColor"/>
    </svg>
  )
}
