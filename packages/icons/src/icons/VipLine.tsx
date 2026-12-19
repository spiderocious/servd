import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VipLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M1.33643 12.6667H14.6698V14H1.33643V12.6667ZM7.33644 5.33333H8.66977V10.6667H7.33644V5.33333ZM5.31318 5.33333L4.07259 8.7418L2.832 5.33333H1.4154L3.40592 10.6425H4.73925L6.72977 5.33333H5.31318ZM11.3364 9.33333V10.6667H10.0031V5.33333H12.6698C13.7743 5.33333 14.6698 6.22877 14.6698 7.33333C14.6698 8.43793 13.7743 9.33333 12.6698 9.33333H11.3364ZM11.3364 6.66667V8H12.6698C13.038 8 13.3364 7.70153 13.3364 7.33333C13.3364 6.96513 13.038 6.66667 12.6698 6.66667H11.3364ZM1.33643 2H14.6698V3.33333H1.33643V2Z" fill="currentColor"/>
    </svg>
  )
}
