import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShoppingBasketLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 1.33331C10.2122 1.33331 12.0031 3.12417 12.0031 5.33331V5.99998H14.6698V7.33331H13.8918L13.3874 13.3886C13.3586 13.7342 13.0697 14 12.723 14H3.28319C2.93646 14 2.64761 13.7342 2.61882 13.3886L2.11376 7.33331H1.33643V5.99998H4.00309V5.33331C4.00309 3.12417 5.79395 1.33331 8.00311 1.33331ZM12.5538 7.33331H3.45176L3.89643 12.6666H12.1091L12.5538 7.33331ZM8.66977 8.66665V11.3333H7.33644V8.66665H8.66977ZM6.00309 8.66665V11.3333H4.66976V8.66665H6.00309ZM11.3364 8.66665V11.3333H10.0031V8.66665H11.3364ZM8.00311 2.66665C6.57497 2.66665 5.40904 3.78929 5.33969 5.20022L5.33643 5.33331V5.99998H10.6698V5.33331C10.6698 3.90518 9.54711 2.73926 8.13617 2.66991L8.00311 2.66665Z" fill="currentColor"/>
    </svg>
  )
}
