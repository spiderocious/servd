import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerDownRightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33309 9.33343L3.33301 3.33352L4.66634 3.3335L4.66641 8.0001L9.72377 8.00016V4.3907L13.9999 8.66683L9.72377 12.943V9.3335L3.33309 9.33343Z" fill="currentColor"/>
    </svg>
  )
}
