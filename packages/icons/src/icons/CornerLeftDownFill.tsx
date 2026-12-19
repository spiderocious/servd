import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function CornerLeftDownFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66668 3.33309L12.6666 3.33301V4.66634L8.00001 4.66641L7.99994 9.72377H11.6094L7.33328 13.9999L3.05713 9.72377H6.66661L6.66668 3.33309Z" fill="currentColor"/>
    </svg>
  )
}
