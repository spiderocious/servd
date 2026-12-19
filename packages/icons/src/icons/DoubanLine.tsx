import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function DoubanLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.1823 10H3.33333V4.66667H12.6667V10H11.5843L10.7178 12.6667H14V14H2V12.6667H5.07487L4.53333 11L5.80141 10.588L6.47681 12.6667H9.31587L10.1823 10ZM2.33333 2H13.6667V3.33333H2.33333V2ZM4.66667 6V8.66667H11.3333V6H4.66667Z" fill="currentColor"/>
    </svg>
  )
}
