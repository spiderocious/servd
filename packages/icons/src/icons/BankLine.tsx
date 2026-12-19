import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BankLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 13.3333H14.6668V14.6666H1.3335V13.3333ZM2.66683 7.99992H4.00016V12.6666H2.66683V7.99992ZM6.00016 7.99992H7.3335V12.6666H6.00016V7.99992ZM8.66683 7.99992H10.0002V12.6666H8.66683V7.99992ZM12.0002 7.99992H13.3335V12.6666H12.0002V7.99992ZM1.3335 4.66658L8.00016 1.33325L14.6668 4.66658V7.33325H1.3335V4.66658ZM2.66683 5.49063V5.99992H13.3335V5.49063L8.00016 2.82397L2.66683 5.49063ZM8.00016 5.33325C7.63196 5.33325 7.3335 5.03477 7.3335 4.66658C7.3335 4.2984 7.63196 3.99992 8.00016 3.99992C8.36836 3.99992 8.66683 4.2984 8.66683 4.66658C8.66683 5.03477 8.36836 5.33325 8.00016 5.33325Z" fill="currentColor"/>
    </svg>
  )
}
