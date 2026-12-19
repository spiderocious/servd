import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileChart2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457ZM8 5.33337V8.00004H10.6667C10.6667 9.47277 9.47273 10.6667 8 10.6667C6.52724 10.6667 5.33333 9.47277 5.33333 8.00004C5.33333 6.52728 6.52724 5.33337 8 5.33337Z" fill="currentColor"/>
    </svg>
  )
}
