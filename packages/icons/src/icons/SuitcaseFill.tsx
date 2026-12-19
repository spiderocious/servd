import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SuitcaseFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.0002 2C10.3684 2 10.6668 2.29848 10.6668 2.66667V4H14.0002C14.3684 4 14.6668 4.29848 14.6668 4.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V4.66667C1.3335 4.29848 1.63198 4 2.00016 4H5.3335V2.66667C5.3335 2.29848 5.63198 2 6.00016 2H10.0002ZM5.3335 5.33333H4.00016V12.6667H5.3335V5.33333ZM12.0002 5.33333H10.6668V12.6667H12.0002V5.33333ZM9.3335 3.33333H6.66683V4H9.3335V3.33333Z" fill="currentColor"/>
    </svg>
  )
}
