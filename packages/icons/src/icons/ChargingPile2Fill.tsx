import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ChargingPile2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M13.3335 7.33333H12.6668V4.66667H13.3335V2.66667H14.6668V4.66667H15.3335V7.33333H14.6668V12C14.6668 13.1046 13.7714 14 12.6668 14C11.5622 14 10.6668 13.1046 10.6668 12V9.33333H9.3335V12.6667H10.0002V14H1.3335V12.6667H2.00016V2.66667C2.00016 2.29848 2.29864 2 2.66683 2H8.66683C9.03503 2 9.3335 2.29848 9.3335 2.66667V8H10.6668C11.4032 8 12.0002 8.59693 12.0002 9.33333V12C12.0002 12.3682 12.2986 12.6667 12.6668 12.6667C13.035 12.6667 13.3335 12.3682 13.3335 12V7.33333ZM6.00016 7.33333V4.66667L3.3335 8.66667H5.3335V11.3333L8.00016 7.33333H6.00016Z" fill="currentColor"/>
    </svg>
  )
}
