import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ParkingBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.33333 9.33333H8.33333C9.622 9.33333 10.6667 8.28867 10.6667 7C10.6667 5.71133 9.622 4.66667 8.33333 4.66667H6V11.3333H7.33333V9.33333ZM2.66667 2H13.3333C13.7015 2 14 2.29848 14 2.66667V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2ZM7.33333 6H8.33333C8.8856 6 9.33333 6.44771 9.33333 7C9.33333 7.55227 8.8856 8 8.33333 8H7.33333V6Z" fill="currentColor"/>
    </svg>
  )
}
