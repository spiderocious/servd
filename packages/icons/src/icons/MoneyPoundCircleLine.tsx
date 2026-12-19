import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyPoundCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 13.3351C10.9486 13.3351 13.3364 10.9473 13.3364 8.00181C13.3364 5.05632 10.9486 2.66851 8.00311 2.66851C5.05757 2.66851 2.66976 5.05632 2.66976 8.00181C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351ZM6.00309 8.66848H5.33643V7.33514H6.00309V6.66847C6.00309 5.37984 7.04777 4.33517 8.33644 4.33517C9.31591 4.33517 10.1544 4.9387 10.5004 5.79417L9.17611 6.12525C8.99791 5.85036 8.68844 5.66851 8.33644 5.66851C7.78417 5.66851 7.33644 6.11622 7.33644 6.66847V7.33514H9.33644V8.66848H7.33644V10.0018H10.6698V11.3351H5.33643V10.0018H6.00309V8.66848Z" fill="currentColor"/>
    </svg>
  )
}
