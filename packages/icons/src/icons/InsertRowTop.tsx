import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InsertRowTop({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 8.66666C13.7015 8.66666 14 8.96512 14 9.33332V13.3333C14 13.7015 13.7015 14 13.3333 14H2.66667C2.29848 14 2 13.7015 2 13.3333V9.33332C2 8.96512 2.29848 8.66666 2.66667 8.66666H13.3333ZM12.6667 9.99999H3.33333V12.6667H12.6667V9.99999ZM8 0.666656C9.84093 0.666656 11.3333 2.15904 11.3333 3.99999C11.3333 5.84094 9.84093 7.33332 8 7.33332C6.15905 7.33332 4.66667 5.84094 4.66667 3.99999C4.66667 2.15904 6.15905 0.666656 8 0.666656ZM8.66667 1.99999H7.33333V3.33266L6 3.33332V4.66666L7.33333 4.66599V5.99999H8.66667V4.66599L10 4.66666V3.33332L8.66667 3.33266V1.99999Z" fill="currentColor"/>
    </svg>
  )
}
