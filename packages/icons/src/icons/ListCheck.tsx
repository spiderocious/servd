import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ListCheck({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 2.66666H14V3.99999H5.33333V2.66666ZM2 2.33333H4V4.33333H2V2.33333ZM2 6.99999H4V8.99999H2V6.99999ZM2 11.6667H4V13.6667H2V11.6667ZM5.33333 7.33333H14V8.66666H5.33333V7.33333ZM5.33333 12H14V13.3333H5.33333V12Z" fill="currentColor"/>
    </svg>
  )
}
