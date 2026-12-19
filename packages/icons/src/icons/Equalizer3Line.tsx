import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Equalizer3Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.66667 2V4H2V5.33333H4.66667V7.33333H6V2H4.66667ZM7.33333 5.33333H14V4H7.33333V5.33333ZM11.3333 8.66667V10.6667H14V12H11.3333V14H10V8.66667H11.3333ZM8.66667 12H2V10.6667H8.66667V12Z" fill="currentColor"/>
    </svg>
  )
}
