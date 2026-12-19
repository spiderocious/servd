import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileLockLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2.66671H3.33333V13.3334H12.6667V5.33337H10V2.66671ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457ZM10 7.33337H10.6667V10.6667H5.33333V7.33337H6V6.66671C6 5.56214 6.8954 4.66671 8 4.66671C9.1046 4.66671 10 5.56214 10 6.66671V7.33337ZM8.66667 7.33337V6.66671C8.66667 6.29852 8.3682 6.00004 8 6.00004C7.6318 6.00004 7.33333 6.29852 7.33333 6.66671V7.33337H8.66667Z" fill="currentColor"/>
    </svg>
  )
}
