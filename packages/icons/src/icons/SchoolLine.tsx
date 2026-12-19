import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function SchoolLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.99984 0.390381L11.9998 4.39038V5.99992H14.6665V12.6666H15.3332V13.9999H0.666504V12.6666H1.33317V5.99992H3.99984V4.39038L7.99984 0.390381ZM11.9998 12.6666H13.3332V7.33325H11.9998V12.6666ZM3.99984 7.33325H2.6665V12.6666H3.99984V7.33325ZM5.33317 4.94267V12.6665H7.33317V7.99992H8.6665V12.6665H10.6665V4.94267L7.99984 2.276L5.33317 4.94267Z" fill="currentColor"/>
    </svg>
  )
}
