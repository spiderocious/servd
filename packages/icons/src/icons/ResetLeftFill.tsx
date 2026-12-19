import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ResetLeftFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 7.99992C14.6668 11.6818 11.6821 14.6666 8.00016 14.6666C4.3183 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.31802 4.3183 1.33325 8.00016 1.33325V2.66659C5.05463 2.66659 2.66683 5.0544 2.66683 7.99992C2.66683 10.9455 5.05463 13.3333 8.00016 13.3333C10.9457 13.3333 13.3335 10.9455 13.3335 7.99992C13.3335 6.35735 12.591 4.88821 11.4232 3.90987L10.0002 5.33325V1.33325H14.0002L12.3692 2.96429C13.7768 4.1866 14.6668 5.98932 14.6668 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
