import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBasket2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.2471 2.29333L12.3878 6.00133L14.6698 6.00146V7.3348L13.8918 7.33467L13.3874 13.3901C13.3586 13.7357 13.0697 14.0015 12.723 14.0015H3.28319C2.93646 14.0015 2.64761 13.7357 2.61882 13.3901L2.11376 7.33467L1.33643 7.3348V6.00146L3.61776 6.00133L5.75908 2.29333L6.91377 2.96L5.15776 6.00133H10.8478L9.09244 2.96L10.2471 2.29333ZM12.5538 7.33467L3.45176 7.3348L3.89643 12.6681H12.1091L12.5538 7.33467ZM8.66977 8.66814V11.3348H7.33644V8.66814H8.66977ZM6.00309 8.66814V11.3348H4.66976V8.66814H6.00309ZM11.3364 8.66814V11.3348H10.0031V8.66814H11.3364Z" fill="currentColor"/>
    </svg>
  )
}
