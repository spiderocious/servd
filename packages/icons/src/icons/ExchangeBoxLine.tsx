import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExchangeBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.66976 3.33516V12.6685H13.3364V3.33516H2.66976ZM2.00309 2.00183H14.0031C14.3713 2.00183 14.6698 2.3003 14.6698 2.6685V13.3351C14.6698 13.7033 14.3713 14.0018 14.0031 14.0018H2.00309C1.63491 14.0018 1.33643 13.7033 1.33643 13.3351V2.6685C1.33643 2.3003 1.63491 2.00183 2.00309 2.00183ZM8.00311 6.00183V4.00183L11.3364 7.33513H5.33643V6.00183H8.00311ZM4.66976 8.66846H10.6698V10.0018H8.00311V12.0018L4.66976 8.66846Z" fill="currentColor"/>
    </svg>
  )
}
