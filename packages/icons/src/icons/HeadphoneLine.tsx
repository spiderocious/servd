import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HeadphoneLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 2.66659C5.05464 2.66659 2.66683 5.0544 2.66683 7.99992H4.66683C5.40321 7.99992 6.00016 8.59685 6.00016 9.33325V12.6666C6.00016 13.403 5.40321 13.9999 4.66683 13.9999H2.66683C1.93045 13.9999 1.3335 13.403 1.3335 12.6666V7.99992C1.3335 4.31802 4.31826 1.33325 8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992V12.6666C14.6668 13.403 14.0699 13.9999 13.3335 13.9999H11.3335C10.5971 13.9999 10.0002 13.403 10.0002 12.6666V9.33325C10.0002 8.59685 10.5971 7.99992 11.3335 7.99992H13.3335C13.3335 5.0544 10.9457 2.66659 8.00016 2.66659ZM2.66683 9.33325V12.6666H4.66683V9.33325H2.66683ZM11.3335 9.33325V12.6666H13.3335V9.33325H11.3335Z" fill="currentColor"/>
    </svg>
  )
}
