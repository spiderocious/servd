import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RegisteredLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 11.6818 11.682 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325ZM8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659ZM8.3335 4.66658C9.62216 4.66658 10.6668 5.71125 10.6668 6.99992C10.6668 7.84445 10.2182 8.58412 9.54623 8.99372L11.2462 11.3333H9.59816L8.14483 9.33325H6.66683V11.3333H5.3335V4.66658H8.3335ZM8.3335 5.99992H6.66683V7.99992H8.3335C8.8533 7.99992 9.28043 7.60332 9.3289 7.09625L9.3335 6.99992C9.3335 6.44763 8.88576 5.99992 8.3335 5.99992Z" fill="currentColor"/>
    </svg>
  )
}
