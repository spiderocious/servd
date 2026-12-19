import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HdFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM5.00016 7.5V6H4.00016V10H5.00016V8.5H6.3335V10H7.3335V6H6.3335V7.5H5.00016ZM9.66683 7H10.6668C10.8509 7 11.0002 7.14927 11.0002 7.33333V8.66667C11.0002 8.85073 10.8509 9 10.6668 9H9.66683V7ZM8.66683 6V10H10.6668C11.4032 10 12.0002 9.40307 12.0002 8.66667V7.33333C12.0002 6.59695 11.4032 6 10.6668 6H8.66683Z" fill="currentColor"/>
    </svg>
  )
}
