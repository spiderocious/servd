import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Icon4kFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM7.66683 9V8H7.00016V6H6.00016V8H5.00016V6H4.00016V9H6.00016V10H7.00016V9H7.66683ZM12.0002 10L10.5002 8L12.0002 6H10.8335L9.66683 7.5V6H8.66683V10H9.66683V8.5L10.8335 10H12.0002Z" fill="currentColor"/>
    </svg>
  )
}
