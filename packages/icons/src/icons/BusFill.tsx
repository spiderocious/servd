import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function BusFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.3335 13.3333H4.66683V14C4.66683 14.3682 4.36835 14.6667 4.00016 14.6667H3.3335C2.96531 14.6667 2.66683 14.3682 2.66683 14V13.3333H2.00016V8H1.3335V5.33333H2.00016V3.33333C2.00016 2.59695 2.59712 2 3.3335 2H12.6668C13.4032 2 14.0002 2.59695 14.0002 3.33333V5.33333H14.6668V8H14.0002V13.3333H13.3335V14C13.3335 14.3682 13.035 14.6667 12.6668 14.6667H12.0002C11.632 14.6667 11.3335 14.3682 11.3335 14V13.3333ZM3.3335 3.33333V9.33333H12.6668V3.33333H3.3335ZM3.3335 10.6667V12H6.00016V10.6667H3.3335ZM10.0002 10.6667V12H12.6668V10.6667H10.0002Z" fill="currentColor"/>
    </svg>
  )
}
