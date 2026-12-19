import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ParkingLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4 2H8.66667C10.8758 2 12.6667 3.79086 12.6667 6C12.6667 8.20913 10.8758 10 8.66667 10H5.33333V14H4V2ZM5.33333 3.33333V8.66667H8.66667C10.1394 8.66667 11.3333 7.47273 11.3333 6C11.3333 4.52724 10.1394 3.33333 8.66667 3.33333H5.33333Z" fill="currentColor"/>
    </svg>
  )
}
