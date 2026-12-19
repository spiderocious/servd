import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function MoneyCnyCircleFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.00311 14.6685C4.3212 14.6685 1.33643 11.6837 1.33643 8.00181C1.33643 4.31994 4.3212 1.33517 8.00311 1.33517C11.685 1.33517 14.6698 4.31994 14.6698 8.00181C14.6698 11.6837 11.685 14.6685 8.00311 14.6685ZM8.66977 8.66848V8.00181H10.6698V6.66847H8.94591L10.3601 5.25429L9.41731 4.31148L8.00311 5.72569L6.58888 4.31148L5.64607 5.25429L7.06031 6.66847H5.33643V8.00181H7.33644V8.66848H5.33643V10.0018H7.33644V11.3351H8.66977V10.0018H10.6698V8.66848H8.66977Z" fill="currentColor"/>
    </svg>
  )
}
