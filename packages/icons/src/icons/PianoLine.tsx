import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PianoLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002ZM2.66683 12.6667H13.3335V9.33333H12.6668V11.3333H11.3335V9.33333H10.0002V11.3333H8.66683V9.33333H7.3335V11.3333H6.00016V9.33333H4.66683V11.3333H3.3335V9.33333H2.66683V12.6667ZM2.66683 8H13.3335V3.33333H2.66683V8Z" fill="currentColor"/>
    </svg>
  )
}
