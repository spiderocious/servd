import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilePdfLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 10.6667H5.33333V5.33337H8C9.47273 5.33337 10.6667 6.52728 10.6667 8.00004C10.6667 9.47277 9.47273 10.6667 8 10.6667ZM6.66667 6.66671V9.33337H8C8.7364 9.33337 9.33333 8.73644 9.33333 8.00004C9.33333 7.26364 8.7364 6.66671 8 6.66671H6.66667ZM10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457Z" fill="currentColor"/>
    </svg>
  )
}
