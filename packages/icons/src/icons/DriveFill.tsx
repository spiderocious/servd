import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DriveFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.29374 2.76397L7.61463 6.78393L3.65484 13.6459L1.3335 9.62667L5.29374 2.76397ZM6.74423 9.62667H14.6668L12.3455 13.6459H4.42374L6.74423 9.62667ZM9.63943 8.95993L5.67882 2.09668H10.3215L14.2821 8.95993H9.63943Z" fill="currentColor"/>
    </svg>
  )
}
