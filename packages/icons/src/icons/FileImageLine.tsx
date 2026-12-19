import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FileImageLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 5.33337V2.66671H3.33333V13.3334H12.6667V5.33337H10ZM2 1.99457C2 1.62941 2.29833 1.33337 2.66567 1.33337H10.6667L13.9998 4.66671L14 13.995C14 14.366 13.7034 14.6667 13.3377 14.6667H2.66227C2.29651 14.6667 2 14.3632 2 14.0055V1.99457ZM7.33333 6.33337C7.33333 6.88564 6.8856 7.33337 6.33333 7.33337C5.78105 7.33337 5.33333 6.88564 5.33333 6.33337C5.33333 5.78109 5.78105 5.33337 6.33333 5.33337C6.8856 5.33337 7.33333 5.78109 7.33333 6.33337ZM11.6667 11.3334L9 6.66671L5.33333 11.3334H11.6667Z" fill="currentColor"/>
    </svg>
  )
}
