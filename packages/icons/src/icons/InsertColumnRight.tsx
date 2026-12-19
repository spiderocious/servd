import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function InsertColumnRight({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66667 2C7.03487 2 7.33333 2.29848 7.33333 2.66667V13.3333C7.33333 13.7015 7.03487 14 6.66667 14H2.66667C2.29848 14 2 13.7015 2 13.3333V2.66667C2 2.29848 2.29848 2 2.66667 2H6.66667ZM6 3.33333H3.33333V12.6667H6V3.33333ZM12 4.66667C13.8409 4.66667 15.3333 6.15905 15.3333 8C15.3333 9.84093 13.8409 11.3333 12 11.3333C10.1591 11.3333 8.66667 9.84093 8.66667 8C8.66667 6.15905 10.1591 4.66667 12 4.66667ZM12.6667 6H11.3333V7.33267L10 7.33333V8.66667L11.3333 8.666V10H12.6667V8.666L14 8.66667V7.33333L12.6667 7.33267V6Z" fill="currentColor"/>
    </svg>
  )
}
