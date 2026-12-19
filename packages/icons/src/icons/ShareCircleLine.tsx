import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.3335 1.36617V2.70785C4.70262 3.03591 2.66683 5.28017 2.66683 7.99992C2.66683 10.9455 5.05464 13.3333 8.00016 13.3333C10.7199 13.3333 12.9642 11.2975 13.2922 8.66658H14.6339C14.2994 12.0355 11.457 14.6666 8.00016 14.6666C4.31826 14.6666 1.3335 11.6818 1.3335 7.99992C1.3335 4.54302 3.96462 1.70065 7.3335 1.36617ZM13.3335 3.60939L8.00016 8.94272L7.05736 7.99992L12.3907 2.66659H9.3335V1.33325H14.6668V6.66658H13.3335V3.60939Z" fill="currentColor"/>
    </svg>
  )
}
