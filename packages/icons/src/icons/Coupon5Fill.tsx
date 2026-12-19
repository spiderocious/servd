import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Coupon5Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0034 9.33314V13.9998C14.0034 14.368 13.705 14.6665 13.3368 14.6665H2.67008C2.3019 14.6665 2.00342 14.368 2.00342 13.9998V9.33314C2.7398 9.33314 3.33675 8.7362 3.33675 7.9998C3.33675 7.2634 2.7398 6.66646 2.00342 6.66646V1.9998C2.00342 1.63161 2.3019 1.33313 2.67008 1.33313H13.3368C13.705 1.33313 14.0034 1.63161 14.0034 1.9998V6.66646C13.267 6.66646 12.6701 7.2634 12.6701 7.9998C12.6701 8.7362 13.267 9.33314 14.0034 9.33314ZM6.00342 3.9998V5.33313H10.0034V3.9998H6.00342ZM6.00342 10.6665V11.9998H10.0034V10.6665H6.00342Z" fill="currentColor"/>
    </svg>
  )
}
