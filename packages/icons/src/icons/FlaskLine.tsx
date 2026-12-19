import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FlaskLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.6663 1.33337V2.66671H9.9996V4.82865C9.9996 5.60038 10.1671 6.36292 10.4905 7.06364L13.3447 13.2476C13.5761 13.7491 13.3572 14.3432 12.8557 14.5746C12.7243 14.6353 12.5814 14.6667 12.4367 14.6667H3.5625C3.01021 14.6667 2.5625 14.219 2.5625 13.6667C2.5625 13.522 2.5939 13.379 2.65454 13.2476L5.50871 7.06364C5.83211 6.36292 5.99959 5.60038 5.99959 4.82865V2.66671H5.33293V1.33337H10.6663ZM8.92487 6.66751H7.07433C7.0048 6.90964 6.92153 7.14811 6.82473 7.38164L6.71933 7.62237L4.08293 13.3334H11.9156L9.27987 7.62237C9.13693 7.31277 9.0184 6.99351 8.92487 6.66751ZM7.33293 4.82865C7.33293 4.99755 7.32653 5.16611 7.31373 5.33395H8.68547C8.67927 5.25325 8.6746 5.17239 8.67147 5.0914L8.66627 4.82865V2.66671H7.33293V4.82865Z" fill="currentColor"/>
    </svg>
  )
}
