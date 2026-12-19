import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileUserLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457ZM8 7.66671C7.07953 7.66671 6.33333 6.92051 6.33333 6.00004C6.33333 5.07957 7.07953 4.33337 8 4.33337C8.92047 4.33337 9.66667 5.07957 9.66667 6.00004C9.66667 6.92051 8.92047 7.66671 8 7.66671ZM5.01831 11.3334C5.18413 9.83337 6.45581 8.66671 8 8.66671C9.5442 8.66671 10.8159 9.83337 10.9817 11.3334H5.01831Z" fill="currentColor"/>
    </svg>
  )
}
