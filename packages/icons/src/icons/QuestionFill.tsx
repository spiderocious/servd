import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QuestionFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 14.6668C4.31826 14.6668 1.3335 11.682 1.3335 8.00016C1.3335 4.31826 4.31826 1.3335 8.00016 1.3335C11.682 1.3335 14.6668 4.31826 14.6668 8.00016C14.6668 11.682 11.682 14.6668 8.00016 14.6668ZM7.3335 10.0002V11.3335H8.66683V10.0002H7.3335ZM8.66683 8.90356C9.63063 8.6167 10.3335 7.72383 10.3335 6.66683C10.3335 5.37816 9.28883 4.3335 8.00016 4.3335C6.86816 4.3335 5.92441 5.13962 5.7117 6.20914L7.01936 6.47068C7.11056 6.01232 7.51503 5.66683 8.00016 5.66683C8.55243 5.66683 9.00016 6.11454 9.00016 6.66683C9.00016 7.2191 8.55243 7.66683 8.00016 7.66683C7.63196 7.66683 7.3335 7.9653 7.3335 8.3335V9.3335H8.66683V8.90356Z" fill="currentColor"/>
    </svg>
  )
}
