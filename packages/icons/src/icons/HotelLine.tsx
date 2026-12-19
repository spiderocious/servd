import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function HotelLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.6668 14H1.3335V12.6667H2.00016V2.66667C2.00016 2.29848 2.29864 2 2.66683 2H12.0002C12.3684 2 12.6668 2.29848 12.6668 2.66667V6H14.0002V12.6667H14.6668V14ZM11.3335 12.6667H12.6668V7.33333H8.66683V12.6667H10.0002V8.66667H11.3335V12.6667ZM11.3335 6V3.33333H3.3335V12.6667H7.3335V6H11.3335ZM4.66683 7.33333H6.00016V8.66667H4.66683V7.33333ZM4.66683 10H6.00016V11.3333H4.66683V10ZM4.66683 4.66667H6.00016V6H4.66683V4.66667Z" fill="currentColor"/>
    </svg>
  )
}
