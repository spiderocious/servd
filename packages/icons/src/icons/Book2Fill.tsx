import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Sets both width and height. Defaults to 16 (the export's native box). */
  size?: number | string
}

export function Book2Fill({ size = 16, ...props }: Readonly<IconProps>) {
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
      <path d="M14 12H4C3.63181 12 3.33333 12.2985 3.33333 12.6667C3.33333 13.0349 3.63181 13.3334 4 13.3334H14V14.6667H4C2.89543 14.6667 2 13.7713 2 12.6667V2.66671C2 1.93033 2.59695 1.33337 3.33333 1.33337H14V12ZM10.6667 6.00004V4.66671H5.33333V6.00004H10.6667Z" fill="currentColor"/>
    </svg>
  )
}
