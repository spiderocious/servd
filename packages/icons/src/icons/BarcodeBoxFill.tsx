import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BarcodeBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM4.00016 4.66667V11.3333H6.00016V4.66667H4.00016ZM6.66683 4.66667V11.3333H8.00016V4.66667H6.66683ZM8.66683 4.66667V11.3333H9.3335V4.66667H8.66683ZM10.0002 4.66667V11.3333H12.0002V4.66667H10.0002Z" fill="currentColor"/>
    </svg>
  )
}
