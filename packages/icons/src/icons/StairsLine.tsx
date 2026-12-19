import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StairsLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2H14V14H2V10H4.66667V7.33333H7.33333V4.66667H10V2ZM11.3333 3.33333V6H8.66667V8.66667H6V11.3333H3.33333V12.6667H12.6667V3.33333H11.3333Z" fill="currentColor"/>
    </svg>
  )
}
