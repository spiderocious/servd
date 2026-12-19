import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBasketFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 1.33331C10.2122 1.33331 12.0031 3.12417 12.0031 5.33331V5.99998H14.6698V7.33331H13.8918L13.3874 13.3886C13.3586 13.7342 13.0697 14 12.723 14H3.28319C2.93646 14 2.64761 13.7342 2.61882 13.3886L2.11376 7.33331H1.33643V5.99998H4.00309V5.33331C4.00309 3.12417 5.79395 1.33331 8.00311 1.33331ZM8.66977 8.66665H7.33644V11.3333H8.66977V8.66665ZM6.00309 8.66665H4.66976V11.3333H6.00309V8.66665ZM11.3364 8.66665H10.0031V11.3333H11.3364V8.66665ZM8.00311 2.66665C6.57497 2.66665 5.40904 3.78929 5.33969 5.20022L5.33643 5.33331V5.99998H10.6698V5.33331C10.6698 3.90518 9.54711 2.73926 8.13617 2.66991L8.00311 2.66665Z" fill="currentColor"/>
    </svg>
  )
}
