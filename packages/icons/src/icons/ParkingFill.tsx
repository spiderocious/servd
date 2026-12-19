import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ParkingFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 2H8.66667C10.8758 2 12.6667 3.79086 12.6667 6C12.6667 8.20913 10.8758 10 8.66667 10H6.66667V14H4V2ZM6.66667 4.66667V7.33333H8.66667C9.40307 7.33333 10 6.7364 10 6C10 5.26362 9.40307 4.66667 8.66667 4.66667H6.66667Z" fill="currentColor"/>
    </svg>
  )
}
