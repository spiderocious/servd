import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SwapLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 13.3351C10.9486 13.3351 13.3364 10.9473 13.3364 8.00181C13.3364 5.05632 10.9486 2.66851 8.00311 2.66851C5.05757 2.66851 2.66976 5.05632 2.66976 8.00181C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351ZM4.66976 6.00184L6.66977 3.66851L8.66977 6.00184H7.33644V8.66848H6.00309V6.00184H4.66976ZM11.3364 10.0018L9.33644 12.3351L7.33644 10.0018H8.66977V7.33514H10.0031V10.0018H11.3364Z" fill="currentColor"/>
    </svg>
  )
}
