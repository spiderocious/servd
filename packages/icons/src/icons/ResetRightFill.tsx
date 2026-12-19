import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ResetRightFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 7.99992C1.3335 11.6818 4.31826 14.6666 8.00016 14.6666C11.682 14.6666 14.6668 11.6818 14.6668 7.99992C14.6668 4.31802 11.682 1.33325 8.00016 1.33325V2.66659C10.9457 2.66659 13.3335 5.0544 13.3335 7.99992C13.3335 10.9455 10.9457 13.3333 8.00016 13.3333C5.05464 13.3333 2.66683 10.9455 2.66683 7.99992C2.66683 6.35735 3.40938 4.88821 4.57712 3.90987L6.00016 5.33325V1.33325H2.00016L3.63115 2.96429C2.22356 4.1866 1.3335 5.98932 1.3335 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
