import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlipHorizontalFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.33325V14.6666H8.66683V1.33325H7.3335ZM4.66683 3.99992V11.9999H2.66683V3.99992H4.66683ZM2.66683 2.66659C1.93045 2.66659 1.3335 3.26354 1.3335 3.99992V11.9999C1.3335 12.7363 1.93045 13.3333 2.66683 13.3333H4.66683C5.40321 13.3333 6.00016 12.7363 6.00016 11.9999V3.99992C6.00016 3.26354 5.40321 2.66659 4.66683 2.66659H2.66683ZM10.0002 3.99992C10.0002 3.26354 10.5971 2.66659 11.3335 2.66659H13.3335C14.0699 2.66659 14.6668 3.26354 14.6668 3.99992V11.9999C14.6668 12.7363 14.0699 13.3333 13.3335 13.3333H11.3335C10.5971 13.3333 10.0002 12.7363 10.0002 11.9999V3.99992Z" fill="currentColor"/>
    </svg>
  )
}
