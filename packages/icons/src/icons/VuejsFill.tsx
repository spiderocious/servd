import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function VuejsFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M0.66748 2H3.33415L8.00083 10L12.6675 2H15.3342L8.00083 14.6667L0.66748 2ZM6.44525 2L8.00083 4.66667L9.55636 2H12.2464L8.00083 9.33333L3.7552 2H6.44525Z" fill="currentColor"/>
    </svg>
  )
}
