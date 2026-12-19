import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FilmLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM5.3335 3.33333V12.6667H10.6668V3.33333H5.3335ZM2.66683 3.33333V4.66667H4.00016V3.33333H2.66683ZM12.0002 3.33333V4.66667H13.3335V3.33333H12.0002ZM2.66683 6V7.33333H4.00016V6H2.66683ZM12.0002 6V7.33333H13.3335V6H12.0002ZM2.66683 8.66667V10H4.00016V8.66667H2.66683ZM12.0002 8.66667V10H13.3335V8.66667H12.0002ZM2.66683 11.3333V12.6667H4.00016V11.3333H2.66683ZM12.0002 11.3333V12.6667H13.3335V11.3333H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
