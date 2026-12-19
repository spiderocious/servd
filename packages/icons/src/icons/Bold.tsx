import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Bold({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 7.33332H8.33333C9.2538 7.33332 10 6.58713 10 5.66666C10 4.74618 9.2538 3.99999 8.33333 3.99999H5.33333V7.33332ZM12 10.3333C12 11.9902 10.6569 13.3333 9 13.3333H4V2.66666H8.33333C9.9902 2.66666 11.3333 4.0098 11.3333 5.66666C11.3333 6.46953 11.0179 7.19872 10.5043 7.73719C11.3986 8.25646 12 9.22466 12 10.3333ZM5.33333 8.66666V12H9C9.92047 12 10.6667 11.2538 10.6667 10.3333C10.6667 9.41286 9.92047 8.66666 9 8.66666H5.33333Z" fill="currentColor"/>
    </svg>
  )
}
