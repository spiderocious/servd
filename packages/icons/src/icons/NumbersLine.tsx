import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function NumbersLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M6 12H2.66667V6.66665H6V12ZM4.66667 10.6666V7.99998H4V10.6666H4.66667ZM8.66667 10.6666V5.33331H8V10.6666H8.66667ZM10 12H6.66667V3.99998H10V12ZM12.6667 10.6666V2.66665H12V10.6666H12.6667ZM14 12H10.6667V1.33331H14V12ZM14.6667 14.6666H2V13.3333H14.6667V14.6666Z" fill="currentColor"/>
    </svg>
  )
}
