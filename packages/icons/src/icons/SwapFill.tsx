import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SwapFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM4.66976 6.00184H6.00309V8.66848H7.33644V6.00184H8.66977L6.66977 3.66851L4.66976 6.00184ZM11.3364 10.0018H10.0031V7.33514H8.66977V10.0018H7.33644L9.33644 12.3351L11.3364 10.0018Z" fill="currentColor"/>
    </svg>
  )
}
