import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function KeyboardBoxFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2H14.0002C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2ZM3.3335 4.66667V6H4.66683V4.66667H3.3335ZM3.3335 7.33333V8.66667H4.66683V7.33333H3.3335ZM3.3335 10V11.3333H12.6668V10H3.3335ZM6.00016 7.33333V8.66667H7.3335V7.33333H6.00016ZM6.00016 4.66667V6H7.3335V4.66667H6.00016ZM8.66683 4.66667V6H10.0002V4.66667H8.66683ZM11.3335 4.66667V6H12.6668V4.66667H11.3335ZM8.66683 7.33333V8.66667H10.0002V7.33333H8.66683ZM11.3335 7.33333V8.66667H12.6668V7.33333H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
