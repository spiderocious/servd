import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SchoolFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M15.3332 12.6665H14.6665V5.99986H11.9998V4.39038L7.99984 0.390381L3.99984 4.39038V5.99986H1.33317V12.6665H0.666504V13.9999H15.3332V12.6665ZM3.99984 12.6666H2.6665V7.33325H3.99984V12.6666ZM11.9998 7.33325H13.3332V12.6666H11.9998V7.33325ZM7.33317 7.99992H8.6665V12.6666H7.33317V7.99992Z" fill="currentColor"/>
    </svg>
  )
}
