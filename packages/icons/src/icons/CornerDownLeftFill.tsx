import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerDownLeftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.6668 9.33343L12.6669 3.33352L11.3336 3.3335L11.3335 8.0001L6.27613 8.00016V4.3907L2 8.66683L6.27613 12.943V9.3335L12.6668 9.33343Z" fill="currentColor"/>
    </svg>
  )
}
