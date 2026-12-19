import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LandscapeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6668 14L7.49223 8.17987L10.0002 4L15.3335 14H10.6668ZM5.3335 6.66667L9.3335 14H1.3335L5.3335 6.66667ZM3.66683 5.33333C2.74636 5.33333 2.00016 4.58714 2.00016 3.66667C2.00016 2.74619 2.74636 2 3.66683 2C4.5873 2 5.3335 2.74619 5.3335 3.66667C5.3335 4.58714 4.5873 5.33333 3.66683 5.33333Z" fill="currentColor"/>
    </svg>
  )
}
