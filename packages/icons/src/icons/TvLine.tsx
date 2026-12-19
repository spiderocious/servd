import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TvLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.2763 3.33336H14.0056C14.3708 3.33336 14.6668 3.62978 14.6668 4.00061V13.3328C14.6668 13.7013 14.3633 14 14.0056 14H1.9947C1.62953 14 1.3335 13.7036 1.3335 13.3328V4.00061C1.3335 3.6321 1.63704 3.33336 1.9947 3.33336H5.72402L4.03366 1.64301L4.97648 0.700195L7.60963 3.33336H8.3907L11.0238 0.700195L11.9666 1.64301L10.2763 3.33336ZM2.66683 4.6667V12.6667H13.3335V4.6667H2.66683Z" fill="currentColor"/>
    </svg>
  )
}
