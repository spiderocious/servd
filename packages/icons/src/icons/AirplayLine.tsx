import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function AirplayLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.26683 9.0222L11.6002 13.4667C11.7106 13.6139 11.6808 13.8229 11.5335 13.9333C11.4758 13.9766 11.4056 14 11.3335 14H4.66683C4.48274 14 4.3335 13.8507 4.3335 13.6667C4.3335 13.5945 4.35689 13.5243 4.40016 13.4667L7.7335 9.0222C7.84396 8.87493 8.0529 8.84507 8.20016 8.95553C8.22543 8.97453 8.2479 8.99693 8.26683 9.0222ZM8.00016 10.8867L6.66683 12.6667H9.3335L8.00016 10.8867ZM12.0002 12.6667V11.3333H13.3335V3.33333H2.66683V11.3333H4.00016V12.6667H1.9947C1.62953 12.6667 1.3335 12.3703 1.3335 11.9994V2.66725C1.3335 2.29874 1.63704 2 1.9947 2H14.0056C14.3708 2 14.6668 2.29642 14.6668 2.66725V11.9994C14.6668 12.3679 14.3633 12.6667 14.0056 12.6667H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
