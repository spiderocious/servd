import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RefundFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6698 4.66667H1.33643V2.66667C1.33643 2.29848 1.63491 2 2.00309 2H14.0031C14.3713 2 14.6698 2.29848 14.6698 2.66667V4.66667ZM14.6698 6V13.3333C14.6698 13.7015 14.3713 14 14.0031 14H2.00309C1.63491 14 1.33643 13.7015 1.33643 13.3333V6H14.6698ZM7.33644 9.33333V7.66667L4.33643 10.6667H11.3364V9.33333H7.33644Z" fill="currentColor"/>
    </svg>
  )
}
