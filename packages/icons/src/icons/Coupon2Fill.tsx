import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Coupon2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M9.33644 1.99977V13.9998H2.00309C1.63491 13.9998 1.33643 13.7013 1.33643 13.3331V9.66646C2.2569 9.66646 3.00309 8.92026 3.00309 7.9998C3.00309 7.07933 2.2569 6.3331 1.33643 6.3331V2.66644C1.33643 2.29825 1.63491 1.99977 2.00309 1.99977H9.33644ZM10.6698 1.99977H14.0031C14.3713 1.99977 14.6698 2.29825 14.6698 2.66644V6.3331C13.7493 6.3331 13.0031 7.07933 13.0031 7.9998C13.0031 8.92026 13.7493 9.66646 14.6698 9.66646V13.3331C14.6698 13.7013 14.3713 13.9998 14.0031 13.9998H10.6698V1.99977Z" fill="currentColor"/>
    </svg>
  )
}
