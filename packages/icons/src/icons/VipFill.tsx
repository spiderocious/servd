import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VipFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00309 2H14.0031C14.3713 2 14.6698 2.29848 14.6698 2.66667V13.3333C14.6698 13.7015 14.3713 14 14.0031 14H2.00309C1.63491 14 1.33643 13.7015 1.33643 13.3333V2.66667C1.33643 2.29848 1.63491 2 2.00309 2ZM7.33644 5.66667V10.3333H8.66977V5.66667H7.33644ZM7.14651 5.66667H5.7372L4.73925 8.40847L3.74131 5.66667H2.33202L4.07259 10.3091H5.40592L7.14651 5.66667ZM10.6698 9H11.6698C12.5902 9 13.3364 8.2538 13.3364 7.33333C13.3364 6.41286 12.5902 5.66667 11.6698 5.66667H9.33644V10.3333H10.6698V9ZM10.6698 7.66667V7H11.6698C11.8538 7 12.0031 7.14927 12.0031 7.33333C12.0031 7.5174 11.8538 7.66667 11.6698 7.66667H10.6698Z" fill="currentColor"/>
    </svg>
  )
}
