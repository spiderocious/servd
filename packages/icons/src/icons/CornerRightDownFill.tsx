import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerRightDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33343 3.33309L3.33352 3.33301L3.3335 4.66634L8.0001 4.66641L8.00016 9.72377H4.3907L8.66683 13.9999L12.943 9.72377H9.3335L9.33343 3.33309Z" fill="currentColor"/>
    </svg>
  )
}
