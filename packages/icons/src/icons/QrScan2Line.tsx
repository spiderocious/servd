import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function QrScan2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10 2H14V5.33333H12.6667V3.33333H10V2ZM6 2V3.33333H3.33333V5.33333H2V2H6ZM10 14V12.6667H12.6667V10.6667H14V14H10ZM6 14H2V10.6667H3.33333V12.6667H6V14ZM2 7.33333H14V8.66667H2V7.33333Z" fill="currentColor"/>
    </svg>
  )
}
