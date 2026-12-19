import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RefundLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3364 5.33333V3.33333H2.66976V5.33333H13.3364ZM13.3364 6.66667H2.66976V12.6667H13.3364V6.66667ZM2.00309 2H14.0031C14.3713 2 14.6698 2.29848 14.6698 2.66667V13.3333C14.6698 13.7015 14.3713 14 14.0031 14H2.00309C1.63491 14 1.33643 13.7015 1.33643 13.3333V2.66667C1.33643 2.29848 1.63491 2 2.00309 2ZM7.33644 9.33333H11.3364V10.6667H4.33643L7.33644 7.66667V9.33333Z" fill="currentColor"/>
    </svg>
  )
}
