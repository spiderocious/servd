import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function EarthquakeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.33317 13.9999C2.99128 13.9999 2.7095 13.7425 2.67099 13.411L2.6665 13.3333V7.33325H0.666504L7.55137 1.07425C7.7845 0.862352 8.13024 0.844692 8.3821 1.02128L8.4483 1.07425L15.3332 7.33325H13.3332V13.3333C13.3332 13.6751 13.0758 13.9569 12.7442 13.9955L12.6665 13.9999H3.33317ZM7.99984 2.46791L3.99984 6.10391V12.6666L6.9045 12.6662L7.83317 11.6666L5.33317 9.33325L8.6665 7.33325L6.99984 5.99991L8.99984 3.99991L8.6665 5.99991L10.3332 7.33325L7.6665 9.33325L9.99984 11.3333L9.1665 12.6662L11.9998 12.6666V6.10457L7.99984 2.46791Z" fill="currentColor"/>
    </svg>
  )
}
