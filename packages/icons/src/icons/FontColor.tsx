import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function FontColor({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M10.1639 9.33333H5.83605L4.76938 12H3.33333L7.33333 2H8.66667L12.6667 12H11.2306L10.1639 9.33333ZM9.6306 8L8 3.92344L6.36938 8H9.6306ZM2 13.3333H14V14.6667H2V13.3333Z" fill="currentColor"/>
    </svg>
  )
}
