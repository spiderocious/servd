import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileZipLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3333 14.6667H2.66667C2.29848 14.6667 2 14.3682 2 14V2.00004C2 1.63185 2.29848 1.33337 2.66667 1.33337H13.3333C13.7015 1.33337 14 1.63185 14 2.00004V14C14 14.3682 13.7015 14.6667 13.3333 14.6667ZM12.6667 13.3334V2.66671H3.33333V13.3334H12.6667ZM9.33333 8.00004V11.3334H6.66667V9.33337H8V8.00004H9.33333ZM8 2.66671H9.33333V4.00004H8V2.66671ZM6.66667 4.00004H8V5.33337H6.66667V4.00004ZM8 5.33337H9.33333V6.66671H8V5.33337ZM6.66667 6.66671H8V8.00004H6.66667V6.66671Z" fill="currentColor"/>
    </svg>
  )
}
