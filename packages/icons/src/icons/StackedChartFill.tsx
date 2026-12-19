import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function StackedChartFill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M5.33333 14H2V8.66667H5.33333V14ZM9.66667 14H6.33333V10H9.66667V14ZM14 14H10.6667V11.3333H14V14ZM9.66667 9.33333H6.33333V2H9.66667V9.33333ZM14 10.6667H10.6667V5.33333H14V10.6667ZM5.33333 8H2V5.33333H5.33333V8Z" fill="currentColor"/>
    </svg>
  )
}
