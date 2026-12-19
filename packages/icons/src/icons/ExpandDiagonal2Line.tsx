import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ExpandDiagonal2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M4.27614 3.33333H6.66667V2H2V6.66667H3.33333V4.27614L6.19526 7.13807L7.13807 6.19526L4.27614 3.33333ZM14 9.33333H12.6667V11.7239L9.80473 8.86193L8.86193 9.80473L11.7239 12.6667H9.33333V14H14V9.33333Z" fill="currentColor"/>
    </svg>
  )
}
