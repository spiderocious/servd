import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExchangeFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00179C1.33643 4.31993 4.3212 1.33516 8.00311 1.33516C11.685 1.33516 14.6698 4.31993 14.6698 8.00179C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 6.00183H5.33643V7.33513H11.3364L8.00311 4.00183V6.00183ZM4.66976 8.66846L8.00311 12.0018V10.0018H10.6698V8.66846H4.66976Z" fill="currentColor"/>
    </svg>
  )
}
