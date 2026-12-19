import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function GuideLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66683 5.33325V10.6666C8.66683 11.7712 7.77143 12.6666 6.66683 12.6666H5.21969C4.94514 13.4434 4.20431 13.9999 3.3335 13.9999C2.22893 13.9999 1.3335 13.1045 1.3335 11.9999C1.3335 10.8953 2.22893 9.99992 3.3335 9.99992C4.20431 9.99992 4.94514 10.5565 5.21969 11.3333H6.66683C7.03503 11.3333 7.3335 11.0348 7.3335 10.6666V5.33325C7.3335 4.22869 8.2289 3.33325 9.3335 3.33325H11.3335V1.33325L14.6668 3.99992L11.3335 6.66659V4.66659H9.3335C8.9653 4.66659 8.66683 4.96507 8.66683 5.33325ZM3.3335 12.6666C3.70168 12.6666 4.00016 12.3681 4.00016 11.9999C4.00016 11.6317 3.70168 11.3333 3.3335 11.3333C2.96531 11.3333 2.66683 11.6317 2.66683 11.9999C2.66683 12.3681 2.96531 12.6666 3.3335 12.6666Z" fill="currentColor"/>
    </svg>
  )
}
