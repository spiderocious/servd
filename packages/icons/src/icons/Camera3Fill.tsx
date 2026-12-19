import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Camera3Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.3335 4.0005C1.3335 3.63199 1.63704 3.33325 1.9947 3.33325H14.0056C14.3708 3.33325 14.6668 3.62967 14.6668 4.0005V13.3327C14.6668 13.7012 14.3633 13.9999 14.0056 13.9999H1.9947C1.62953 13.9999 1.3335 13.7035 1.3335 13.3327V4.0005ZM9.3335 11.9999C11.1744 11.9999 12.6668 10.5075 12.6668 8.66659C12.6668 6.82565 11.1744 5.33325 9.3335 5.33325C7.49256 5.33325 6.00016 6.82565 6.00016 8.66659C6.00016 10.5075 7.49256 11.9999 9.3335 11.9999ZM2.66683 4.66659V5.99992H4.66683V4.66659H2.66683ZM2.66683 1.33325H6.66683V2.66659H2.66683V1.33325Z" fill="currentColor"/>
    </svg>
  )
}
