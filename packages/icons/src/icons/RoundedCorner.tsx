import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function RoundedCorner({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 12.6667V14H12.6667V12.6667H14ZM11.3333 12.6667V14H10V12.6667H11.3333ZM8.66667 12.6667V14H7.33333V12.6667H8.66667ZM6 12.6667V14H4.66667V12.6667H6ZM3.33333 12.6667V14H2V12.6667H3.33333ZM14 10V11.3333H12.6667V10H14ZM3.33333 10V11.3333H2V10H3.33333ZM3.33333 7.33333V8.66667H2V7.33333H3.33333ZM10.6667 2C12.4583 2 13.9211 3.41577 13.9969 5.18881L14 5.33333V8.66667H12.6667V5.33333C12.6667 4.27262 11.8298 3.39787 10.7837 3.33675L10.6667 3.33333H7.33333V2H10.6667ZM3.33333 4.66667V6H2V4.66667H3.33333ZM3.33333 2V3.33333H2V2H3.33333ZM6 2V3.33333H4.66667V2H6Z" fill="currentColor"/>
    </svg>
  )
}
