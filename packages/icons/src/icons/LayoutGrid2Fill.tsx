import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function LayoutGrid2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M2.00016 2C1.63198 2 1.3335 2.29848 1.3335 2.66667V5.33333H5.00016V2H2.00016ZM6.3335 2V5.33333H9.66683V2H6.3335ZM11.0002 2V5.33333H14.6668V2.66667C14.6668 2.29848 14.3684 2 14.0002 2H11.0002ZM14.6668 6.66667H11.0002V9.33333H14.6668V6.66667ZM14.6668 10.6667H11.0002V14H14.0002C14.3684 14 14.6668 13.7015 14.6668 13.3333V10.6667ZM9.66683 14V10.6667H6.3335V14H9.66683ZM5.00016 14V10.6667H1.3335V13.3333C1.3335 13.7015 1.63198 14 2.00016 14H5.00016ZM1.3335 9.33333H5.00016V6.66667H1.3335V9.33333ZM6.3335 6.66667H9.66683V9.33333H6.3335V6.66667Z" fill="currentColor"/>
    </svg>
  )
}
