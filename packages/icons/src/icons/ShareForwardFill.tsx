import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ShareForwardFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M8.66667 9.33333H7.33333C5.02801 9.33333 3.02635 10.6335 2.02159 12.5405C2.00729 12.3622 2 12.1819 2 12C2 8.31813 4.98477 5.33333 8.66667 5.33333V2L15.3333 7.33333L8.66667 12.6667V9.33333Z" fill="currentColor"/>
    </svg>
  )
}
