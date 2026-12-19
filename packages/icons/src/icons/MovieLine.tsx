import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MovieLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66227C1.3335 2.29651 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29663 14.6668 2.66227V13.3377C14.6668 13.7035 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7034 1.3335 13.3377V2.66227ZM2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM7.08143 5.60973L10.334 7.77813C10.4566 7.8598 10.4897 8.0254 10.408 8.14793C10.3884 8.1772 10.3633 8.20233 10.334 8.22187L7.08143 10.3903C6.9589 10.472 6.7933 10.4389 6.71163 10.3163C6.68243 10.2725 6.66683 10.2211 6.66683 10.1684V5.83161C6.66683 5.68433 6.78623 5.56494 6.9335 5.56494C6.98616 5.56494 7.03763 5.58052 7.08143 5.60973Z" fill="currentColor"/>
    </svg>
  )
}
