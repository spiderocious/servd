import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExchangeLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00179C1.33643 4.31993 4.3212 1.33516 8.00311 1.33516C11.685 1.33516 14.6698 4.31993 14.6698 8.00179C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 13.3351C10.9486 13.3351 13.3364 10.9473 13.3364 8.00179C13.3364 5.05631 10.9486 2.66849 8.00311 2.66849C5.05757 2.66849 2.66976 5.05631 2.66976 8.00179C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351ZM4.66976 8.66846H10.6698V10.0018H8.00311V12.0018L4.66976 8.66846ZM8.00311 6.00183V4.00183L11.3364 7.33513H5.33643V6.00183H8.00311Z" fill="currentColor"/>
    </svg>
  )
}
