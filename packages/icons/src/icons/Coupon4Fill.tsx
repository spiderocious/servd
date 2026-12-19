import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Coupon4Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.66977 13.9998H2.00309C1.63491 13.9998 1.33643 13.7013 1.33643 13.3331V2.66645C1.33643 2.29827 1.63491 1.99979 2.00309 1.99979H6.66977C6.66977 2.73617 7.26671 3.33312 8.00311 3.33312C8.73951 3.33312 9.33644 2.73617 9.33644 1.99979H14.0031C14.3713 1.99979 14.6698 2.29827 14.6698 2.66645V13.3331C14.6698 13.7013 14.3713 13.9998 14.0031 13.9998H9.33644C9.33644 13.2634 8.73951 12.6665 8.00311 12.6665C7.26671 12.6665 6.66977 13.2634 6.66977 13.9998ZM4.00309 5.33312V10.6665H5.33643V5.33312H4.00309ZM10.6698 5.33312V10.6665H12.0031V5.33312H10.6698Z" fill="currentColor"/>
    </svg>
  )
}
