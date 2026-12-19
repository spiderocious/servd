import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyPoundCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM6.00309 8.66848V10.0018H5.33643V11.3351H10.6698V10.0018H7.33644V8.66848H9.33644V7.33514H7.33644V6.66847C7.33644 6.11622 7.78417 5.66851 8.33644 5.66851C8.68844 5.66851 8.99791 5.85036 9.17611 6.12525L10.5004 5.79417C10.1544 4.9387 9.31591 4.33517 8.33644 4.33517C7.04777 4.33517 6.00309 5.37984 6.00309 6.66847V7.33514H5.33643V8.66848H6.00309Z" fill="currentColor"/>
    </svg>
  )
}
