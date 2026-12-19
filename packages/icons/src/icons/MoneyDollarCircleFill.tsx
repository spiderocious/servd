import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyDollarCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM5.66976 9.33514V10.6685H7.33644V12.0018H8.66977V10.6685H9.33644C10.2569 10.6685 11.0031 9.92234 11.0031 9.00181C11.0031 8.08134 10.2569 7.33514 9.33644 7.33514H6.66977C6.48567 7.33514 6.33643 7.18594 6.33643 7.00181C6.33643 6.81774 6.48567 6.66847 6.66977 6.66847H10.3364V5.33518H8.66977V4.00184H7.33644V5.33518H6.66977C5.74929 5.33518 5.00309 6.08136 5.00309 7.00181C5.00309 7.92234 5.74929 8.66848 6.66977 8.66848H9.33644C9.52051 8.66848 9.66977 8.81774 9.66977 9.00181C9.66977 9.18594 9.52051 9.33514 9.33644 9.33514H5.66976Z" fill="currentColor"/>
    </svg>
  )
}
