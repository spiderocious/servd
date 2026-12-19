import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerLeftUpFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66668 12.6668L12.6666 12.6669V11.3336L8.00001 11.3335L7.99994 6.27614H11.6094L7.33328 2L3.05713 6.27614H6.66661L6.66668 12.6668Z" fill="currentColor"/>
    </svg>
  )
}
