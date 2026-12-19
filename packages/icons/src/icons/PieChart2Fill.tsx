import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PieChart2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.36615V8.66658H14.6339C14.2994 12.0355 11.457 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.543 3.96462 1.70063 7.3335 1.36615ZM8.66683 0.361816C12.3692 0.680725 15.3194 3.63092 15.6382 7.33325H8.66683V0.361816Z" fill="currentColor"/>
    </svg>
  )
}
