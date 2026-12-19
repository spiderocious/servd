import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Brush4Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6.00016 3.33114V7.51294H4.66683V3.33114H3.3335V9.33114H12.6668V3.33114H6.00016ZM13.3335 10.6645H2.66683V11.9978H13.3335V10.6645ZM2.00016 9.33114V2.66447C2.00016 2.29628 2.29864 1.9978 2.66683 1.9978H13.3335C13.7017 1.9978 14.0002 2.29628 14.0002 2.66447V9.33114H14.6668V12.6645C14.6668 13.0327 14.3684 13.3311 14.0002 13.3311H8.66683V15.3311H7.3335V13.3311H2.00016C1.63198 13.3311 1.3335 13.0327 1.3335 12.6645V9.33114H2.00016Z" fill="currentColor"/>
    </svg>
  )
}
