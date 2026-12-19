import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MapPinAddFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M12.2427 11.5759L8 15.8185L3.75736 11.5759C1.41421 9.23272 1.41421 5.43376 3.75736 3.09061C6.10051 0.747465 9.89947 0.747465 12.2427 3.09061C14.5858 5.43376 14.5858 9.23272 12.2427 11.5759ZM7.33333 6.66659H5.33333V7.99992H7.33333V9.99992H8.66667V7.99992H10.6667V6.66659H8.66667V4.66659H7.33333V6.66659Z" fill="currentColor"/>
    </svg>
  )
}
