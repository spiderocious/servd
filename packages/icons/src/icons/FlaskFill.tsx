import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlaskFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6663 1.33337V2.66671H9.9996V4.82865C9.9996 5.60038 10.1671 6.36292 10.4905 7.06364L13.3447 13.2476C13.5761 13.7491 13.3572 14.3432 12.8557 14.5746C12.7243 14.6353 12.5814 14.6667 12.4367 14.6667H3.5625C3.01021 14.6667 2.5625 14.219 2.5625 13.6667C2.5625 13.522 2.5939 13.379 2.65454 13.2476L5.50871 7.06364C5.83211 6.36292 5.99959 5.60038 5.99959 4.82865V2.66671H5.33293V1.33337H10.6663ZM8.66627 2.66671H7.33293V5.33337H8.66627V2.66671Z" fill="currentColor"/>
    </svg>
  )
}
