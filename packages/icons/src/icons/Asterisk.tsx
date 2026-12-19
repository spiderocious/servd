import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Asterisk({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66637 2L8.66623 6.84467L12.8625 4.42265L13.5292 5.57735L9.33357 7.99933L13.5292 10.4227L12.8625 11.5773L8.66623 9.15467L8.66637 14H7.33303L7.3329 9.15467L3.13688 11.5773L2.47021 10.4227L6.66555 8L2.47021 5.57735L3.13688 4.42265L7.3329 6.84467L7.33303 2H8.66637Z" fill="currentColor"/>
    </svg>
  )
}
