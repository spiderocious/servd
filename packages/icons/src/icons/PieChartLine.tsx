import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PieChartLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 1.63845V3.05427C4.04561 3.84545 2.66683 5.76166 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.2384 13.3333 12.1546 11.9545 12.9458 9.99992H14.3616C13.5121 12.7047 10.9852 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 5.01482 3.29542 2.48797 6.00016 1.63845ZM8.00016 1.33325C11.682 1.33325 14.6668 4.31802 14.6668 7.99992C14.6668 8.22492 14.6557 8.44732 14.6339 8.66658H7.3335V1.36617C7.55276 1.3444 7.77516 1.33325 8.00016 1.33325ZM8.66683 2.70785V7.33325H13.2922C12.9914 4.92077 11.0793 3.00868 8.66683 2.70785Z" fill="currentColor"/>
    </svg>
  )
}
