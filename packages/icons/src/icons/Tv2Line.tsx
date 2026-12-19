import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Tv2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 2.66725C1.3335 2.29874 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29642 14.6668 2.66725V11.9994C14.6668 12.3679 14.3633 12.6667 14.0056 12.6667H1.9947C1.62953 12.6667 1.3335 12.3703 1.3335 11.9994V2.66725ZM2.66683 3.33333V11.3333H13.3335V3.33333H2.66683ZM3.3335 13.3333H12.6668V14.6667H3.3335V13.3333Z" fill="currentColor"/>
    </svg>
  )
}
