import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonalLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M11.7239 3.33333H9.33333V2H14V6.66667H12.6667V4.27614L9.80473 7.13807L8.86193 6.19526L11.7239 3.33333ZM2 9.33333H3.33333V11.7239L6.19526 8.86193L7.13807 9.80473L4.27614 12.6667H6.66667V14H2V9.33333Z" fill="currentColor"/>
    </svg>
  )
}
