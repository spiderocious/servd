import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function PianoFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M3.3335 9.33333V11.3333H4.66683V9.33333H6.00016V11.3333H7.3335V9.33333H8.66683V11.3333H10.0002V9.33333H11.3335V11.3333H12.6668V9.33333H14.6668V13.3333C14.6668 13.7015 14.3684 14 14.0002 14H2.00016C1.63198 14 1.3335 13.7015 1.3335 13.3333V9.33333H3.3335ZM14.0002 2C14.3684 2 14.6668 2.29848 14.6668 2.66667V8H1.3335V2.66667C1.3335 2.29848 1.63198 2 2.00016 2H14.0002Z" fill="currentColor"/>
    </svg>
  )
}
