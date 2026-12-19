import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlipHorizontalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.33325V14.6666H8.66683V1.33325H7.3335ZM1.3335 3.99992C1.3335 3.26354 1.93045 2.66659 2.66683 2.66659H4.66683C5.40321 2.66659 6.00016 3.26354 6.00016 3.99992V11.9999C6.00016 12.7363 5.40321 13.3333 4.66683 13.3333H2.66683C1.93045 13.3333 1.3335 12.7363 1.3335 11.9999V3.99992ZM13.3335 3.99992V11.9999H11.3335V3.99992H13.3335ZM11.3335 2.66659C10.5971 2.66659 10.0002 3.26354 10.0002 3.99992V11.9999C10.0002 12.7363 10.5971 13.3333 11.3335 13.3333H13.3335C14.0699 13.3333 14.6668 12.7363 14.6668 11.9999V3.99992C14.6668 3.26354 14.0699 2.66659 13.3335 2.66659H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
