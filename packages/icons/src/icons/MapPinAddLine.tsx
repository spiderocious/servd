import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPinAddLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 13.9329L11.2998 10.6331C13.1223 8.81065 13.1223 5.85587 11.2998 4.03342C9.4774 2.21097 6.52261 2.21097 4.70017 4.03342C2.87772 5.85587 2.87772 8.81065 4.70017 10.6331L8 13.9329ZM8 15.8185L3.75736 11.5759C1.41421 9.23272 1.41421 5.43376 3.75736 3.09061C6.10051 0.747465 9.89947 0.747465 12.2427 3.09061C14.5858 5.43376 14.5858 9.23272 12.2427 11.5759L8 15.8185ZM7.33333 6.66659V4.66659H8.66667V6.66659H10.6667V7.99992H8.66667V9.99992H7.33333V7.99992H5.33333V6.66659H7.33333Z" fill="currentColor"/>
    </svg>
  )
}
