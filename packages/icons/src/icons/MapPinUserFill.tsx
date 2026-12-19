import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPinUserFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3893 10.5413C13.1218 8.71265 13.0919 5.82555 11.2998 4.03342C9.4774 2.21097 6.52261 2.21097 4.70017 4.03342C2.90803 5.82555 2.87823 8.71265 4.61075 10.5413C5.31842 9.41512 6.5718 8.66659 8 8.66659C9.4282 8.66659 10.6816 9.41512 11.3893 10.5413ZM8 15.8185L3.75736 11.5759C1.41421 9.23272 1.41421 5.43376 3.75736 3.09061C6.10051 0.747465 9.89947 0.747465 12.2427 3.09061C14.5858 5.43376 14.5858 9.23272 12.2427 11.5759L8 15.8185ZM8 7.99992C6.8954 7.99992 6 7.10452 6 5.99992C6 4.89535 6.8954 3.99992 8 3.99992C9.1046 3.99992 10 4.89535 10 5.99992C10 7.10452 9.1046 7.99992 8 7.99992Z" fill="currentColor"/>
    </svg>
  )
}
