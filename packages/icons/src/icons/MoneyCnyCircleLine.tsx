import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyCnyCircleLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.00311 13.3351C10.9486 13.3351 13.3364 10.9473 13.3364 8.00181C13.3364 5.05632 10.9486 2.66851 8.00311 2.66851C5.05757 2.66851 2.66976 5.05632 2.66976 8.00181C2.66976 10.9473 5.05757 13.3351 8.00311 13.3351ZM8.66977 8.66848H10.6698V10.0018H8.66977V11.3351H7.33644V10.0018H5.33643V8.66848H7.33644V8.00181H5.33643V6.66847H7.06031L5.64607 5.25429L6.58888 4.31148L8.00311 5.72569L9.41731 4.31148L10.3601 5.25429L8.94591 6.66847H10.6698V8.00181H8.66977V8.66848Z" fill="currentColor"/>
    </svg>
  )
}
