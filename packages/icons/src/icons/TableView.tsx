import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function TableView({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V2.66667C14.6668 2.29848 14.3684 2 14.0002 2H2.00016ZM5.3335 3.33333V5.33333H2.66683V3.33333H5.3335ZM2.66683 9.33333V6.66667H5.3335V9.33333H2.66683ZM2.66683 10.6667H5.3335V12.6667H2.66683V10.6667ZM6.66683 10.6667H13.3335V12.6667H6.66683V10.6667ZM13.3335 9.33333H6.66683V6.66667H13.3335V9.33333ZM13.3335 3.33333V5.33333H6.66683V3.33333H13.3335Z" fill="currentColor"/>
    </svg>
  )
}
