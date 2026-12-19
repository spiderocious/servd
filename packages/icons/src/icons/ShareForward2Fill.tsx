import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForward2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66683 12.6666H13.3335V9.33325H14.6668V13.3333C14.6668 13.7015 14.3684 13.9999 14.0002 13.9999H2.00016C1.63198 13.9999 1.3335 13.7015 1.3335 13.3333V9.33325H2.66683V12.6666ZM8.00016 6.66659H6.00016C4.66978 6.66659 3.49108 7.31605 2.76387 8.31525C3.23904 5.85667 5.40277 3.99992 8.00016 3.99992V1.33325L13.3335 5.33325L8.00016 9.33325V6.66659Z" fill="currentColor"/>
    </svg>
  )
}
