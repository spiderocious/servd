import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyPoundBoxLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 2.00183H14.0031C14.3713 2.00183 14.6698 2.3003 14.6698 2.6685V13.3351C14.6698 13.7033 14.3713 14.0018 14.0031 14.0018H2.00309C1.63491 14.0018 1.33643 13.7033 1.33643 13.3351V2.6685C1.33643 2.3003 1.63491 2.00183 2.00309 2.00183ZM2.66976 3.33516V12.6685H13.3364V3.33516H2.66976ZM6.00309 8.66846H5.33643V7.33513H6.00309V6.66846C6.00309 5.37983 7.04777 4.33516 8.33644 4.33516C9.31591 4.33516 10.1544 4.93869 10.5004 5.79416L9.17611 6.12524C8.99791 5.85035 8.68844 5.6685 8.33644 5.6685C7.78417 5.6685 7.33644 6.11621 7.33644 6.66846V7.33513H9.33644V8.66846H7.33644V10.0018H10.6698V11.3351H5.33643V10.0018H6.00309V8.66846Z" fill="currentColor"/>
    </svg>
  )
}
