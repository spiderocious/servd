import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileMusicLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6667 5.33337V6.66671H8.66667V9.66671C8.66667 10.5872 7.92047 11.3334 7 11.3334C6.07953 11.3334 5.33333 10.5872 5.33333 9.66671C5.33333 8.74624 6.07953 8.00004 7 8.00004C7.11413 8.00004 7.2256 8.01151 7.33333 8.03337V5.33337H10V2.66671H3.33333V13.3334H12.6667V5.33337H10.6667ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457Z" fill="currentColor"/>
    </svg>
  )
}
