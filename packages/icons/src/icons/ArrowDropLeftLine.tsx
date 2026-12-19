import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function ArrowDropLeftLine({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M7.8856 8.00033L9.77127 9.88593L8.8284 10.8287L6 8.00033L8.8284 5.17188L9.77127 6.11469L7.8856 8.00033Z" fill="currentColor"/>
    </svg>
  )
}
