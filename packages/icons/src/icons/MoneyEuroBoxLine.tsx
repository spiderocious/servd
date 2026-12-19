import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyEuroBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 2.00183H14.0031C14.3713 2.00183 14.6698 2.3003 14.6698 2.6685V13.3351C14.6698 13.7033 14.3713 14.0018 14.0031 14.0018H2.00309C1.63491 14.0018 1.33643 13.7033 1.33643 13.3351V2.6685C1.33643 2.3003 1.63491 2.00183 2.00309 2.00183ZM2.66976 3.33516V12.6685H13.3364V3.33516H2.66976ZM6.70311 7.33513H10.0031V8.66846H6.70311C6.85751 9.42926 7.53011 10.0018 8.33644 10.0018C8.74657 10.0018 9.12204 9.85373 9.41237 9.608L10.5464 10.364C9.99804 10.961 9.21091 11.3351 8.33644 11.3351C6.79224 11.3351 5.52055 10.1685 5.35474 8.66846H4.66976V7.33513H5.35474C5.52055 5.83518 6.79224 4.6685 8.33644 4.6685C9.21091 4.6685 9.99804 5.04268 10.5464 5.63967L9.41244 6.39567C9.12211 6.14997 8.74657 6.00183 8.33644 6.00183C7.53011 6.00183 6.85751 6.57442 6.70311 7.33513Z" fill="currentColor"/>
    </svg>
  )
}
