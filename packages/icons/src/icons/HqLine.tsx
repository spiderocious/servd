import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HqLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM5.00016 7.5H6.3335V6H7.3335V10H6.3335V8.5H5.00016V10H4.00016V6H5.00016V7.5ZM10.8335 10V11H9.8335V10H9.3335C8.9653 10 8.66683 9.70153 8.66683 9.33333V6.66667C8.66683 6.29848 8.9653 6 9.3335 6H11.3335C11.7017 6 12.0002 6.29848 12.0002 6.66667V9.33333C12.0002 9.70153 11.7017 10 11.3335 10H10.8335ZM9.66683 7V9H11.0002V7H9.66683Z" fill="currentColor"/>
    </svg>
  )
}
