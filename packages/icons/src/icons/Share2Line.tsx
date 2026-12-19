import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Share2Line({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8 1.72388L12.1381 5.86194L11.1953 6.80473L8.66667 4.27616V10.6667H7.33333V4.27616L4.80474 6.80473L3.86193 5.86194L8 1.72388ZM2 12V9.33333H3.33333V12C3.33333 12.3682 3.63181 12.6667 4 12.6667H12C12.3682 12.6667 12.6667 12.3682 12.6667 12V9.33333H14V12C14 13.1046 13.1046 14 12 14H4C2.89543 14 2 13.1046 2 12Z" fill="currentColor"/>
    </svg>
  )
}
