import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Icon4kLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 3.33333V12.6667H13.3335V3.33333H2.66683ZM2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM7.66683 9H7.00016V10H6.00016V9H4.00016V6H5.00016V8H6.00016V6H7.00016V8H7.66683V9ZM12.0002 10H10.8335L9.66683 8.5V10H8.66683V6H9.66683V7.5L10.8335 6H12.0002L10.5002 8L12.0002 10Z" fill="currentColor"/>
    </svg>
  )
}
