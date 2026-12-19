import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HotelFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 12.6667H12.6668V7.33333H8.66683V12.6667H10.0002V8.66667H11.3335V12.6667ZM2.00016 12.6667V2.66667C2.00016 2.29848 2.29864 2 2.66683 2H12.0002C12.3684 2 12.6668 2.29848 12.6668 2.66667V6H14.0002V12.6667H14.6668V14H1.3335V12.6667H2.00016ZM4.66683 7.33333V8.66667H6.00016V7.33333H4.66683ZM4.66683 10V11.3333H6.00016V10H4.66683ZM4.66683 4.66667V6H6.00016V4.66667H4.66683Z" fill="currentColor"/>
    </svg>
  )
}
