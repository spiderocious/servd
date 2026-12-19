import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PieChart2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00016 0.333252C12.2344 0.333252 15.6668 3.76574 15.6668 7.99992C15.6668 8.22452 15.6572 8.44685 15.6382 8.66658H14.6339C14.2994 12.0355 11.457 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.54302 3.96462 1.70065 7.3335 1.36617V0.361836C7.55323 0.342911 7.77556 0.333252 8.00016 0.333252ZM7.3335 2.70785C4.70262 3.03591 2.66683 5.28017 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.7199 13.3333 12.9642 11.2975 13.2922 8.66658H7.3335V2.70785ZM8.66683 1.70125V7.33325H14.2988C13.9886 4.3679 11.6322 2.01147 8.66683 1.70125Z" fill="currentColor"/>
    </svg>
  )
}
